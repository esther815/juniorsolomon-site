// 겨울 특강 학부모 알림톡 (Supabase Edge Function: special-notice)
// POST {action:'received', phone}  (홈페이지, 누구나)   → 방금 접수한 신청에 「접수 확인」 알림톡 (10분 안 · 1회)
// POST {action:'confirm', id}      (원장·관리자 로그인) → 입금 확인 처리 + 「등록 확정」 알림톡
// Secrets(원장님이 Supabase에 직접 입력): SOLAPI_API_KEY · SOLAPI_API_SECRET · SOLAPI_PF_ID · SOLAPI_SENDER
//   SOLAPI_SPECIAL_RECEIVED_TEMPLATE_ID(접수 확인) · SOLAPI_SPECIAL_CONFIRM_TEMPLATE_ID(등록 확정)
// 값이 없으면 보내지 않고 {status:'skipped'}만 돌려준다. 입금 확인 처리는 알림톡과 상관없이 저장된다.
import { createClient } from "npm:@supabase/supabase-js@2";
import { SolapiMessageService } from "npm:solapi";

const env = (k: string) => Deno.env.get(k) ?? "";
function serviceKey(): string {
  if (env("SUPABASE_SERVICE_ROLE_KEY")) return env("SUPABASE_SERVICE_ROLE_KEY");
  if (env("SUPABASE_SECRET_KEY")) return env("SUPABASE_SECRET_KEY");
  try { const o = JSON.parse(env("SUPABASE_SECRET_KEYS") || "{}"); return String(Object.values(o)[0] ?? ""); } catch { return ""; }
}
const sb = createClient(env("SUPABASE_URL"), serviceKey(), { auth: { persistSession: false } });
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

async function isAdmin(req: Request): Promise<boolean> {
  const jwt = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!jwt) return false;
  const { data } = await sb.auth.getUser(jwt);
  if (!data?.user) return false;
  const { data: a } = await sb.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
  return !!a;
}
// wish: "[겨울 특강 등록] 특강명 · 반 · 세션 · 재원생 형제 5% · 456,000원 · 자녀 이름"
function parse(wish: string) {
  const body = wish.replace(/^\[[^\]]*\]\s*/, "");
  const parts = body.split(" · ");
  const amt = parts.find((p) => /원$/.test(p)) ?? "";
  const kid = (parts.find((p) => p.startsWith("자녀 ")) ?? "").replace(/^자녀\s+/, "");
  return { title: parts[0] ?? "겨울 특강", amount: amt, kid };
}
async function send(to: string, tpl: string, vars: Record<string, string>) {
  const key = env("SOLAPI_API_KEY"), secret = env("SOLAPI_API_SECRET"), pf = env("SOLAPI_PF_ID"), from = env("SOLAPI_SENDER").replace(/\D/g, "");
  if (!(key && secret && pf && from && tpl)) return { status: "skipped", reason: "not_configured" };
  try {
    const svc = new SolapiMessageService(key, secret);
    const res = await Promise.race([
      svc.send({ to, from, kakaoOptions: { pfId: pf, templateId: tpl, disableSms: env("SOLAPI_FALLBACK_SMS") !== "1", variables: vars } }),
      new Promise((_, rej) => setTimeout(() => rej(new Error("시간 초과")), 8000)),
    ]) as { failedMessageList?: { statusMessage?: string; statusCode?: string }[] };
    const bad = res?.failedMessageList?.[0];
    return bad ? { status: "failed", reason: `${bad.statusMessage ?? "접수 실패"} (${bad.statusCode ?? ""})` } : { status: "sent" };
  } catch (e) { return { status: "failed", reason: String(e instanceof Error ? e.message : e).slice(0, 120) }; }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  let b: Record<string, any> = {};
  try { b = await req.json(); } catch { /* empty */ }
  try {
    if (b.action === "received") {
      const ph = String(b.phone ?? "").replace(/\D/g, "");
      if (!/^0\d{8,10}$/.test(ph)) return json({ ok: false }, 400);
      const { data: row } = await sb.from("consult_requests").select("*").eq("phone", ph).eq("kind", "form")
        .like("wish", "[겨울 특강 등록]%").is("received_notice_at", null)
        .gt("created_at", new Date(Date.now() - 10 * 60000).toISOString()).order("created_at", { ascending: false }).limit(1).maybeSingle();
      if (!row) return json({ ok: true, notice: { status: "skipped", reason: "no_row" } });
      await sb.from("consult_requests").update({ received_notice_at: new Date().toISOString() }).eq("id", row.id);
      const p = parse(row.wish ?? "");
      const notice = await send(ph, env("SOLAPI_SPECIAL_RECEIVED_TEMPLATE_ID"), { "#{학부모명}": row.guardian_name ?? "", "#{특강명}": p.title, "#{금액}": p.amount || "상담 후 안내", "#{자녀명}": p.kid });
      return json({ ok: true, notice });
    }
    if (b.action === "confirm") {
      if (!(await isAdmin(req))) return json({ ok: false, error: "not allowed" }, 403);
      const { data: row } = await sb.from("consult_requests").select("*").eq("id", Number(b.id)).maybeSingle();
      if (!row) return json({ ok: false, error: "not found" }, 404);
      const now = new Date().toISOString();
      await sb.from("consult_requests").update({ paid_at: row.paid_at ?? now, handled_at: row.handled_at ?? now }).eq("id", row.id);
      if (row.confirm_notice_at) return json({ ok: true, notice: { status: "skipped", reason: "already_sent" } });
      const to = String(row.phone ?? "").replace(/\D/g, "");
      if (!to) return json({ ok: true, notice: { status: "skipped", reason: "no_phone" } });
      const p = parse(row.wish ?? "");
      const notice = await send(to, env("SOLAPI_SPECIAL_CONFIRM_TEMPLATE_ID"), { "#{학부모명}": row.guardian_name ?? "", "#{특강명}": p.title, "#{자녀명}": p.kid });
      if (notice.status === "sent") await sb.from("consult_requests").update({ confirm_notice_at: now }).eq("id", row.id);
      return json({ ok: true, notice });
    }
    return json({ ok: false, error: "unknown action" }, 400);
  } catch (e) {
    return json({ ok: false, error: e instanceof Error ? e.message : String(e) }, 500);
  }
});

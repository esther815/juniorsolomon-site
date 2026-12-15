// 월간 피드백 AI 도우미 (OpenAI gpt-4o-mini)
//  mode "book"   : 책 제목·작가·출판사 → 결말을 밝히지 않는 짧은 책 소개
//  mode "comment": 선생님이 적은 학생의 질문·말한 내용 → 그 안에서만 만든 짧은 코멘트
// 호출 자격: 승인된 강사·데스크·지점장·원장만. 키는 Secret OPENAI_API_KEY 에서만 읽고 어떤 응답에도 싣지 않는다.

const OPENAI_API_KEY = (Deno.env.get("OPENAI_API_KEY") || "").trim();
const KEY_OK = /^sk-[A-Za-z0-9_-]{20,}$/.test(OPENAI_API_KEY);
const SB_URL = Deno.env.get("SUPABASE_URL") || "";
const SB_ANON = Deno.env.get("SUPABASE_ANON_KEY") || "";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
function json(o: unknown, status = 200) {
  return new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });
}

const SYS_BOOK = [
  "너는 학원 교사가 학부모에게 보내는 월간 수업 소식의 '이달의 책' 소개를 쓰는 도우미다.",
  "입력은 책 제목, 작가, 출판사다. 알려진 책이면 2~3문장, 180자 안팎의 짧은 소개를 쓴다.",
  "결말, 반전, 중요한 사건을 절대 밝히지 않는다. 책을 읽고 싶어지는 정도로 소재와 분위기만 쓴다.",
  "확실히 아는 내용만 쓴다. 그 책이 정확히 어떤 책인지 확신이 없으면 지어내지 말고 intro 를 빈 문자열로, unsure 를 true 로 준다.",
  "문체는 학부모께 드리는 정중한 '-습니다' 체. 긴 줄표(—), 과장된 상투어, 판에 박힌 인사말은 쓰지 않는다.",
  '반드시 JSON 객체만 출력한다: {"intro":"...","unsure":false}',
].join("\n");

const SYS_COMMENT = [
  "너는 학원 교사가 학부모에게 보내는 월간 수업 소식에서 '학생별 코멘트'를 쓰는 도우미다.",
  "입력은 교사가 적은 '학생이 만든 질문'과 '학생이 말한 내용'이다. 오직 이 안에 있는 내용만 근거로 2~3문장, 220자 안팎의 코멘트를 쓴다.",
  "입력에 없는 사실, 수업 장면, 성격, 성적, 다른 학생과의 비교, 진단·평가·단정은 절대 쓰지 않는다.",
  "'능력을 키우고 있다', '성장하고 있다', '깊이 이해하고 있다' 같은 능력·성장·이해도 평가 문장은 쓰지 않는다. 학생이 실제로 한 질문과 말을 되짚어 주는 데서 멈춘다.",
  "질문이나 말한 내용이 어떤 생각의 움직임을 보여 주는지 구체적으로 짚고, 마지막 문장에 집에서 이어 물어볼 만한 질문 하나를 제안한다.",
  "문체는 학부모께 드리는 정중한 '-습니다' 체. 긴 줄표(—), 과장된 칭찬, 판에 박힌 인사말은 쓰지 않는다. 학생 이름은 입력으로 주어졌을 때만 쓴다.",
  '반드시 JSON 객체만 출력한다: {"comment":"..."}',
].join("\n");

async function allowed(auth: string): Promise<boolean> {
  if (!SB_URL || !SB_ANON || !auth) return false;
  const h = { Authorization: auth, apikey: SB_ANON, "Content-Type": "application/json" };
  try {
    const s = await fetch(`${SB_URL}/rest/v1/rpc/is_staff`, { method: "POST", headers: h, body: "{}" });
    if (s.ok && (await s.json()) === true) return true;
    const u = await fetch(`${SB_URL}/auth/v1/user`, { headers: h });
    if (!u.ok) return false;
    const id = (await u.json())?.id;
    if (!id) return false;
    const p = await fetch(`${SB_URL}/rest/v1/profiles?id=eq.${id}&select=role,status`, { headers: h });
    const rows = p.ok ? await p.json() : [];
    return Array.isArray(rows) && rows[0]?.role === "teacher" && rows[0]?.status === "approved";
  } catch (_) {
    return false;
  }
}

function clip(v: unknown, n: number) { return String(v ?? "").trim().slice(0, n); }

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    if (!OPENAI_API_KEY) return json({ error: "no_key" }, 500);
    if (!KEY_OK) return json({ error: "bad_key_format" }, 500);
    if (!(await allowed(req.headers.get("Authorization") || ""))) return json({ error: "forbidden" }, 403);
    const b = await req.json().catch(() => ({}));
    let sys = "", user = "";
    if (b.mode === "book") {
      const t = clip(b.title, 200);
      if (!t) return json({ error: "bad_input" }, 400);
      sys = SYS_BOOK;
      user = `제목: ${t}\n작가: ${clip(b.author, 100) || "(미입력)"}\n출판사: ${clip(b.publisher, 100) || "(미입력)"}`;
    } else if (b.mode === "comment") {
      const q = clip(b.question, 1000), s = clip(b.said, 2000);
      if (!q && !s) return json({ error: "bad_input" }, 400);
      sys = SYS_COMMENT;
      user = `학생 이름: ${clip(b.name, 30) || "(입력 안 함)"}\n학생이 만든 질문: ${q || "(없음)"}\n학생이 말한 내용: ${s || "(없음)"}`;
    } else return json({ error: "bad_input" }, 400);

    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${OPENAI_API_KEY}` },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.3,
        response_format: { type: "json_object" },
        messages: [{ role: "system", content: sys }, { role: "user", content: user }],
      }),
    });
    if (!r.ok) return json({ error: "openai", status: r.status }, 502);
    const d = await r.json();
    let o: Record<string, unknown> = {};
    try { o = JSON.parse(d?.choices?.[0]?.message?.content ?? "{}"); } catch (_) { o = {}; }
    if (b.mode === "book") return json({ intro: clip(o.intro, 600), unsure: o.unsure === true || !clip(o.intro, 600) });
    return json({ comment: clip(o.comment, 1500) });
  } catch (e) {
    console.error("fb-ai", e instanceof Error ? e.name : "error");
    return json({ error: "server_error" }, 500);
  }
});

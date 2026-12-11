// Put your own backend URL here. NEVER put a secret API key in frontend code.
// The backend should accept {prompt} and return {text}.
const AI_ENDPOINT = "";
async function askAI(prompt, fallback) {
  if (!AI_ENDPOINT) return fallback;
  try {
    const r = await fetch(AI_ENDPOINT, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({prompt})});
    const d = await r.json();
    return d.text || fallback;
  } catch (e) { return fallback; }
}
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;"}[c]));
$("#theme").onclick = () => document.body.classList.toggle("dark");

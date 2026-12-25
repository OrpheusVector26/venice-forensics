// Venice AI client stub. Server-side only: the key must never ship to a browser.
declare const process: { env: Record<string, string | undefined> };
// Disabled unless VENICE_API_KEY is present in the server environment.
const BASE = process.env.VENICE_BASE_URL ?? "https://api.venice.ai/api/v1";
export function veniceEnabled(): boolean { return Boolean(process.env.VENICE_API_KEY); }
export async function veniceChat(model: string, messages: {role:string;content:string}[]) {
  const key = process.env.VENICE_API_KEY;
  if (!key) throw new Error("VENICE_API_KEY not set — Venice adapter disabled");
  const r = await fetch(`${BASE}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model, messages }),
  });
  if (!r.ok) throw new Error(`Venice API ${r.status}`);
  return r.json();
}

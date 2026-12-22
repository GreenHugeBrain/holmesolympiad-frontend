// Thin API client: JWT header, silent token refresh, uniform errors, blob downloads.
const BASE = import.meta.env?.VITE_API_URL || "http://localhost:8000/api/v1";
const KEY = "ho_tokens";

export const tokens = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } },
  set(v) { localStorage.setItem(KEY, JSON.stringify(v)); },
  clear() { localStorage.removeItem(KEY); },
};

export class ApiError extends Error {
  constructor(status, code, message, details) {
    super(message);
    Object.assign(this, { status, code, details });
  }
}

async function send(path, { method = "GET", body, form, auth = true, token } = {}) {
  const headers = {};
  const tk = token || (auth ? tokens.get().access_token : null);
  if (tk) headers.Authorization = `Bearer ${tk}`;
  let payload = form;
  if (!form && body !== undefined) { headers["Content-Type"] = "application/json"; payload = JSON.stringify(body); }
  try { return await fetch(BASE + path, { method, headers, body: payload }); }
  catch { throw new ApiError(0, "network", "Network error"); }
}

async function refresh() {
  const rt = tokens.get().refresh_token;
  if (!rt) return false;
  const res = await send("/auth/refresh", { method: "POST", token: rt, auth: false });
  if (!res.ok) return false;
  tokens.set({ ...tokens.get(), access_token: (await res.json()).access_token });
  return true;
}

export async function api(path, opts = {}) {
  let res = await send(path, opts);
  if (res.status === 401 && opts.auth !== false && (await refresh())) res = await send(path, opts);
  if (!res.ok) {
    let e = {};
    try { e = (await res.json()).error || {}; } catch { /* non-JSON error */ }
    if (res.status === 401 && opts.auth !== false) { tokens.clear(); globalThis.window?.dispatchEvent(new Event("ho-logout")); }
    throw new ApiError(res.status, e.code || "error", e.message || res.statusText, e.details);
  }
  if (opts.blob) return res.blob();
  return (res.headers.get("content-type") || "").includes("json") ? res.json() : res.text();
}

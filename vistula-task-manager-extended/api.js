// Shared Supabase REST helper
let CFG = null;

async function loadConfig() {
  if (!CFG) CFG = await (await fetch('config.json')).json();
  return CFG;
}

async function api(path, options = {}) {
  const c = await loadConfig();
  const res = await fetch(`${c.supabaseUrl}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: c.supabaseAnonKey,
      Authorization: `Bearer ${c.supabaseAnonKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(options.headers || {})
    }
  });
  if (!res.ok) throw new Error(`${res.status}: ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

const BASE = "https://api.mercadolibre.com";

export async function fetchAPI(path: string, init: RequestInit = {}) {
  const url = path.startsWith("http") ? path : `${BASE}${path}`;
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

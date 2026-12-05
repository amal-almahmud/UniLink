const apiBaseUrl = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5001"
).replace(/\/+$/, "");

export async function apiRequest(path, { method = "GET", body, token } = {}) {
  const headers = {};

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${apiBaseUrl}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const result = await response.json().catch(() => null);

  if (!response.ok || result?.success === false) {
    throw new Error(result?.message || `Request failed (${response.status}).`);
  }

  if (result === null) {
    throw new Error("The server returned an unexpected response.");
  }

  return result;
}
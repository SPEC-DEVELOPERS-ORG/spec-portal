// One place for talking to the backend: address, login token, and errors.
const API = import.meta.env.VITE_API_URL;
// Mock services are available only after an explicit local opt-in.
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Used by the mock services so pages behave like they wait for a server.
export async function mockReply(value, ms = 300) {
  await wait(ms);
  return structuredClone(value);
}

function token() {
  try {
    return JSON.parse(localStorage.getItem("spec_dashboard_session"))?.token;
  } catch {
    return null;
  }
}

export async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...(token() ? { Authorization: `Bearer ${token()}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    let message = "Something went wrong. Try again.";
    try {
      message = (await res.json()).message || message;
    } catch {
      /* no JSON body */
    }
    throw new Error(message);
  }
  return res.status === 204 ? null : res.json();
}

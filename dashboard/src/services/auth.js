// Mock authentication is opt-in for local development.
// By default, authentication uses the shared backend.
const API = import.meta.env.VITE_API_URL;
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";
export { STAFF_ROLES, ROLE_HOME } from "../config/roles";

// Test accounts, only used while VITE_USE_MOCK is true. Remove later.
const MOCK_USERS = {
  "executive@spec.club": { id: 1, name: "Executive Board", role: "executive" },
  "head@spec.club": { id: 2, name: "Riya S.", role: "division_head", division: "dev" },
  "mentor@spec.club": { id: 3, name: "Samuel T.", role: "mentor" },
  "member@spec.club": { id: 4, name: "Abel T.", role: "member" },
};
const MOCK_PASSWORD = "demo123";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Returns { token, user } or throws Error with a message the page can show.
export async function login(email, password) {
  if (USE_MOCK) {
    await wait(600);
    const user = MOCK_USERS[email.toLowerCase()];
    if (!user || password !== MOCK_PASSWORD) throw new Error("Wrong email or password.");
    return { token: "mock-token", user };
  }

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("Wrong email or password.");
  return res.json(); // expected: { token, user: { id, name, role, division? } }
}

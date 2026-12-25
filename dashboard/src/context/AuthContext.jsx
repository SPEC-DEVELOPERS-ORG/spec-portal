import { createContext, useContext, useState } from "react";
import { login as loginRequest, STAFF_ROLES } from "../services/auth";
const KEY = "spec_dashboard_session";
const AuthContext = createContext(null);

function readSession() {
  try {
    const session = JSON.parse(localStorage.getItem(KEY));

    if (!session?.user || !session?.token) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
}
export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

  async function login(email, password) {
    const data = await loginRequest(email, password);

    if (!STAFF_ROLES.includes(data.user.role)) {
      throw new Error("NOT_STAFF");
    }

    const nextSession = {
      ...data,
      user: {
        ...data.user,
        email: data.user.email || email.trim(),
      },
    };

    localStorage.setItem(KEY, JSON.stringify(nextSession));
    setSession(nextSession);

    return nextSession.user;
  }

  function logout() {
    localStorage.removeItem(KEY);
    setSession(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        token: session?.token ?? null,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// The context hook is intentionally exported with its provider for app consumers.
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

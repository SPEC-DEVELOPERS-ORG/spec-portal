import { createContext, useContext, useState } from "react";
import { login as loginRequest, STAFF_ROLES } from "../services/auth";

const KEY = "spec_dashboard_session";
const AuthContext = createContext(null);

function readSession() {
  try {
    return JSON.parse(localStorage.getItem(KEY));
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

    localStorage.setItem(KEY, JSON.stringify(data));
    setSession(data);

    return data.user;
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

export const useAuth = () => useContext(AuthContext);
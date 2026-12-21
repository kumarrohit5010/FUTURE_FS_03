import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    try {
      const saved = localStorage.getItem("cozycup_admin");
      const token = localStorage.getItem("cozycup_token");
      return saved && token ? JSON.parse(saved) : null;
    } catch {
      localStorage.removeItem("cozycup_admin");
      localStorage.removeItem("cozycup_token");
      return null;
    }
  });

  const login = (user, token) => {
    localStorage.setItem("cozycup_admin", JSON.stringify(user));
    localStorage.setItem("cozycup_token", token);
    setAdmin(user);
  };

  const logout = () => {
    localStorage.removeItem("cozycup_admin");
    localStorage.removeItem("cozycup_token");
    setAdmin(null);
  };

  const value = useMemo(() => ({ admin, login, logout }), [admin]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
import React, { createContext, useState } from "react";
import type { User } from "../types/doubt";

export interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("@doubt-tracker:user");
    return stored ? JSON.parse(stored) : null;
  });

  function login(user: User) {
    localStorage.setItem("@doubt-tracker:user", JSON.stringify(user));
    setUser(user);
  }

  function logout() {
    localStorage.removeItem("@doubt-tracker:user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

import React, { createContext, useContext, useState, useEffect } from "react";
import { User } from "@/types/pos";
import { MOCK_USERS, MOCK_PASSWORDS } from "@/lib/pos-data";

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem("pos_user");
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const login = (username: string, password: string): boolean => {
    const foundUser = MOCK_USERS.find((u) => u.username === username);
    if (!foundUser) return false;
    if (MOCK_PASSWORDS[username] !== password) return false;
    setUser(foundUser);
    sessionStorage.setItem("pos_user", JSON.stringify(foundUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("pos_user");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

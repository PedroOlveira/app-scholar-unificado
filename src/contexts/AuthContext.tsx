// src/contexts/AuthContext.tsx
import React, { createContext, useContext, useState } from "react";

type Role = "admin" | "professor" | "student";

export type User = {
  id: number;
  name: string;
  email: string;
  role: Role;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading] = useState(false);

  const signIn = async (email: string, password: string) => {
    if (!email || !password) return false;

    let role: Role = "student";
    if (email.includes("admin")) role = "admin";
    else if (email.includes("prof")) role = "professor";

    setUser({
      id: role === "student" ? 3 : role === "professor" ? 2 : 1,
      name:
        role === "student"
          ? "Aluno Teste"
          : role === "professor"
          ? "Professor Teste"
          : "Administrador",
      email,
      role,
    });

    return true;
  };

  const signOut = async () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

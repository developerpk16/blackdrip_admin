import React, { createContext, useContext, useState, useEffect } from "react";
import { getUser, loginWithPassword } from "../api/auth";

interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  user: { name: string } | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ name: string } | null>(null);

  useEffect(() => {
    // Check if user is already logged in (simulate session persistence)
    const isTokenAvailable = localStorage.getItem("token");
    if (isTokenAvailable) {
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      // 1. Attempt to authenticate the user and retrieve the token
      const AUTH_TOKEN = await loginWithPassword(email, password);
      // 2. Store the received token in localStorage for future authenticated requests
      localStorage.setItem("token", AUTH_TOKEN);
      // 3. Fetch user details using the token
      const USER = await getUser();
      // 5. Set the user state with the name (fallback to "Admin" if data is missing)
      setUser({
        name: `${USER?.first_name ?? "Admin"} ${USER?.last_name ?? ""}`,
      });
      // 6. Mark user as authenticated
      setIsAuthenticated(true);
    } catch (error: any) {
      setIsAuthenticated(false);
      console.error("Login error:", error.message);
      alert(error.message); // Or set an error state
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

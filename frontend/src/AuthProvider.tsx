import { createContext, useEffect, useState,type ReactNode } from "react";
import { AxiosAPI } from "./apis/axios";

interface AuthContextType {
  user: any | null;
  loading: boolean;
  checkAuth: () => Promise<any>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>({
  user: null, loading: true,
  checkAuth: function (): Promise<any> {
    throw new Error("Function not implemented.");
  },
  logout: function (): Promise<void> {
    throw new Error("Function not implemented.");
  }
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const axiosInstance = AxiosAPI.getInstance();

  const checkAuth = async () => {
    if (user) return user; // ✅ cached

    setLoading(true);
    try {
      const res = await axiosInstance.get("/auth/me", {
        withCredentials: true,
      });
      setUser(res.data.user);
      return res.data.user;
    } catch {
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await axiosInstance.post("/auth/logout", {}, { withCredentials: true });
    setUser(null);
  };

  // useEffect(() => {
  //   console.log("AuthProvider - Checking authentication status");
  //   axiosInstance.get("/auth/me")
  //     .then(res => {
  //       setUser(res.data.user)
  //       console.log("AuthProvider - User authenticated:", res.data.user);
  //   })
  //     .catch((err) => {
  //       setUser(null)
  //       console.log("AuthProvider - No authenticated user");
  //   })
  //     .finally(() => setLoading(false));
  // }, []);

  return (
    <AuthContext.Provider value={{ user, loading, checkAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

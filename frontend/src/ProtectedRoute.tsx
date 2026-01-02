import { Navigate, Outlet } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthProvider";

export function ProtectedRoute() {
  const auth = useContext(AuthContext);
  const [checked, setChecked] = useState(false);

  if (!auth) throw new Error("AuthProvider missing");

  const { user, loading, checkAuth } = auth;

  useEffect(() => {
    checkAuth().finally(() => setChecked(true));
  }, []);

  if (!checked || loading) return <div>Checking auth...</div>;
  if (!user) return <Navigate to="/" replace />;

  return <Outlet />;
}

import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

interface ProtectedRouteProps {
  children: React.ReactNode;
  priv: boolean;
}

export function ProtectedRoute({ children, priv }: ProtectedRouteProps) {
  const { user } = useAuth();

  if (!!user === priv) {
    return <>{children}</>;
  }

  return <Navigate to={priv ? "/login" : "/"} />;
}

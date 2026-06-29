import { Navigate } from "react-router-dom";
import type { User } from "../types/Index";

interface Props {
  loggedIn: boolean;
  currentUser?: User | null;
  requireAdmin?: boolean;
  children: React.ReactNode;
}

export default function ProtectedRoute({ loggedIn, currentUser, requireAdmin=false, children }: Props) {

  if (!loggedIn) {
    return <Navigate to="/login" replace/>;
  }
  if (requireAdmin && currentUser?.role !== "ADMIN") {
    return <Navigate to="/home" replace />;
  }

  return <>{children}</>;
}
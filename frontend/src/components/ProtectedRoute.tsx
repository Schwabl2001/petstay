import { Navigate } from "react-router-dom";

interface Props {
  children: React.ReactNode;
  loggedIn: boolean;
}

export default function ProtectedRoute({ children, loggedIn }: Props) {

  if (!loggedIn) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
}
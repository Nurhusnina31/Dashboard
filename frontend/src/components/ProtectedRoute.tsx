import { useEffect, useState } from "react";

import { Navigate, Outlet } from "react-router-dom";

import { getMe } from "../services/auth.service";

type ProtectedRouteProps = {
  allowedRoles: string[];
};

function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const [isChecking, setIsChecking] = useState(true);

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const verifyUser = async () => {
      // Get token from browser storage
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");

      // No token means user
      // is not logged in
      if (!token) {
        setIsAuthenticated(false);

        setIsChecking(false);

        return;
      }

      try {
        // Ask backend whether
        // the token is still valid
        const result = await getMe(token);

        // Current user returned
        // by /api/auth/me
        const user = result.data.user;

        // Save current role
        setUserRole(user.role);

        // Authentication successful
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Authentication check failed:", error);

        // Token is invalid,
        // expired or authentication failed

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        sessionStorage.removeItem("token");

        sessionStorage.removeItem("user");

        setUserRole(null);

        setIsAuthenticated(false);
      } finally {
        // Authentication check finished
        setIsChecking(false);
      }
    };

    verifyUser();
  }, []);

  // Wait while backend checks token
  if (isChecking) {
    return <div>Checking authentication...</div>;
  }

  // User is not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // User is authenticated
  // but does not have the correct role
  if (!userRole || !allowedRoles.includes(userRole)) {
    // Admin tried to enter
    // a normal-user route
    if (userRole === "admin") {
      return <Navigate to="/admin/overview" replace />;
    }

    // Normal user tried to enter
    // an admin route
    return <Navigate to="/user/overview" replace />;
  }

  // User is authenticated
  // and has the correct role
  return <Outlet />;
}

export default ProtectedRoute;

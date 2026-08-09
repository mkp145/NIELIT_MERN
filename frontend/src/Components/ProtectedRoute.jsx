import { Navigate } from "react-router-dom";

export default function ProtectedRoute({
    children,
    allowedRole
}) {

    const token = localStorage.getItem("Token");
    const role = localStorage.getItem("role");

    // User not logged in
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Wrong role
    if (role !== allowedRole) {
        return <Navigate to="/login" replace />;
    }

    // Authorized
    return children;
}
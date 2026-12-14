import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../auth";

export default function PublicOnlyRoute() {
    const { user } = useAuth();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/movies";

    if (user) {
        return <Navigate to={from} replace />;
    }

    return <Outlet />;

}

import { Navigate, Outlet } from "react-router-dom";

import { LoadingPage } from "../../pages/LoadingPage/LoadingPage.jsx";

export const RestrictedRouteComponent = ({ isAuth, initialized, redirectTo = "/" }) => {
    if (!initialized) return <LoadingPage />;

    return isAuth ? <Navigate to={redirectTo} replace /> : <Outlet />;
};

import { Navigate, Outlet } from "react-router-dom";

import { LoadingPage } from "../../pages/LoadingPage/LoadingPage.jsx";

export const PrivateRouteComponent = ({ isAuth, initialized, redirectTo = "/login" }) => {
    if (!initialized) return <LoadingPage />;

    return isAuth ? <Outlet /> : <Navigate to={redirectTo} replace />;
};

import { showAuthPrompt } from "../AuthPrompt/AuthPrompt.jsx";
import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { LoadingPage } from "../../pages/LoadingPage/LoadingPage.jsx";

export const PrivateRouteComponent = ({ isAuth, initialized, redirectTo = "/login" }) => {
    useEffect(() => {
        if (initialized && !isAuth) {
            showAuthPrompt("Увійдіть, щоб переглянути цю сторінку.");
        }
    }, [isAuth, initialized]);

    if (!initialized) {
        return <LoadingPage />
    };

    return isAuth ? <Outlet /> : <Navigate to={redirectTo} replace />;
};

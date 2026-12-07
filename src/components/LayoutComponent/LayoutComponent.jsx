import { LoadingComponent } from "../LoadingComponent/LoadingComponent.jsx";
import { ErrorComponent } from "../ErrorComponent/ErrorComponent.jsx";
import { getProfileThunk } from "../../redux/slices/authSlice/authThunks.js";
import { useDispatch, useSelector } from "react-redux";
import { Outlet } from "react-router-dom";

import { HeaderComponent } from "../HeaderComponent/HeaderComponent.jsx";
import { FooterComponent } from "../FooterComponent/FooterComponent.jsx";

export const LayoutComponent = () => {
    const dispatch = useDispatch();
    const { session, profileStatus, profileError } = useSelector((state) => state.auth);

    return (
        <>
            <HeaderComponent />
            {profileStatus === "loading" && <LoadingComponent title="Завантажуємо профіль…" compact />}
            {session && profileStatus === "failed" && (
                <ErrorComponent
                    title="Не вдалося завантажити профіль"
                    error={profileError}
                    onRetry={() => dispatch(getProfileThunk(session.user.id))}
                    compact
                />
            )}
            <main>
                <Outlet />
            </main>
            <FooterComponent />
        </>
    )
}
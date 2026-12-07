import { useDispatch, useSelector } from "react-redux";

import { ContainerComponent } from "../../components/ContainerComponent/ContainerComponent.jsx";
import { ErrorComponent } from "../../components/ErrorComponent/ErrorComponent.jsx";
import { LoadingComponent } from "../../components/LoadingComponent/LoadingComponent.jsx";
import { getProfileThunk } from "../../redux/slices/authSlice/authThunks.js";

export default function ProfilePage() {
    const dispatch = useDispatch();
    const { session, profileStatus, profileError } = useSelector((state) => state.auth);

    return (
        <ContainerComponent>
            <h1>Профіль</h1>
            {profileStatus === "loading" && <LoadingComponent title="Завантажуємо профіль…" compact />}
            {session && profileStatus === "failed" && (
                <ErrorComponent
                    title="Не вдалося завантажити профіль"
                    error={profileError}
                    onRetry={() => dispatch(getProfileThunk(session.user.id))}
                    compact
                />
            )}
        </ContainerComponent>
    );
}

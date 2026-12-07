import { ContainerComponent } from "../../components/ContainerComponent/ContainerComponent.jsx";
import { LoadingComponent } from "../../components/LoadingComponent/LoadingComponent.jsx";
import { ErrorComponent } from "../../components/ErrorComponent/ErrorComponent.jsx";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useParams } from "react-router-dom";

import { getPastGamesThunk } from "../../redux/slices/gamesSlice/gamesThunks.js";
import {
    selectPastError,
    selectPastGames,
    selectPastStatus,
} from "../../redux/slices/gamesSlice/selectors.js";

export default function SingleMyEventPage() {
    const dispatch = useDispatch();
    const location = useLocation();
    const { eventId } = useParams();
    const userId = useSelector((state) => state.auth.session?.user?.id);
    const initialized = useSelector((state) => state.auth.initialized);
    const games = useSelector(selectPastGames);
    const status = useSelector(selectPastStatus);
    const error = useSelector(selectPastError);

    useEffect(() => {
        if (userId && status === "idle") {
            dispatch(getPastGamesThunk(userId));
        }
    }, [dispatch, status, userId]);

    const fromLocation = location.state?.from ?? "/my-events";
    const game = games.find((game) => String(game.id) === eventId);

    return (
        <ContainerComponent>
            <Link to={fromLocation}>Назад</Link>
            <h1>Подія</h1>

            <section aria-label="Деталі події">
                {(!initialized || (userId && (status === "idle" || status === "loading"))) && (
                    <LoadingComponent title="Завантажуємо подію…" />
                )}
                {initialized && !userId && <Link to="/login">Увійти, щоб переглянути гру</Link>}
                {userId && status === "failed" && (
                    <ErrorComponent
                        title="Не вдалося завантажити подію"
                        error={error}
                        onRetry={() => dispatch(getPastGamesThunk(userId))}
                        showHomeLink
                    />
                )}
                {userId && status === "succeeded" && (
                    game ? (
                        <>
                            <h2>{game.sport}</h2>
                            <p>{new Date(game.started_at).toLocaleString("uk-UA")}</p>
                            <p>{game.location}</p>
                        </>
                    ) : <p>Гра недоступна</p>
                )}
            </section>
        </ContainerComponent>
    );
}

import { ContainerComponent } from "../../components/ContainerComponent/ContainerComponent.jsx";
import { LoadingComponent } from "../../components/LoadingComponent/LoadingComponent.jsx";
import { ErrorComponent } from "../../components/ErrorComponent/ErrorComponent.jsx";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useParams } from "react-router-dom";

import { selectUserId } from "../../redux/auth/selectors.js";
import { getPastGamesThunk, getPlannedGamesThunk } from "../../redux/games/operations.js";
import {
    selectPlannedGames,
    selectPlannedStatus,
    selectPlannedError,
    selectPastError,
    selectPastGames,
    selectPastStatus,
} from "../../redux/games/selectors.js";

export default function SingleMyEventPage() {
    const dispatch = useDispatch();
    const location = useLocation();
    const { eventId } = useParams();
    const userId = useSelector(selectUserId);
    const plannedGames = useSelector(selectPlannedGames);
    const plannedStatus = useSelector(selectPlannedStatus);
    const plannedError = useSelector(selectPlannedError);
    const pastGames = useSelector(selectPastGames);
    const pastStatus = useSelector(selectPastStatus);
    const pastError = useSelector(selectPastError);

    const matchesId = item => String(item.id) === eventId;
    const plannedGame = plannedStatus === "succeeded" && plannedGames.find(matchesId);
    const pastGame = pastStatus === "succeeded" && pastGames.find(matchesId);
    const game = plannedGame || pastGame;
    const checkPast = plannedStatus === "succeeded" && !plannedGame;
    const status = checkPast ? pastStatus : plannedStatus;
    const error = checkPast ? pastError : plannedError;
    const fetchGames = checkPast ? getPastGamesThunk : getPlannedGamesThunk;

    useEffect(() => {
        if (userId && !game && status === "idle") {
            dispatch(fetchGames(userId));
        }
    }, [dispatch, userId, game, status, fetchGames]);

    const fromLocation = location.state?.from ?? "/my-events";

    return (
        <ContainerComponent>
            <Link to={fromLocation}>Назад</Link>
            <h1>Подія</h1>

            <section aria-label="Деталі події">
                {!game && (status === "idle" || status === "loading") && (
                    <LoadingComponent title="Завантажуємо подію…" />
                )}
                {!game && status === "failed" && (
                    <ErrorComponent
                        title="Не вдалося завантажити подію"
                        error={error}
                        onRetry={() => dispatch(fetchGames(userId))}
                        showHomeLink
                    />
                )}
                {game ? (
                    <>
                        <h2>{game.sport}</h2>
                        <p>{new Date(game.started_at).toLocaleString("uk-UA")}</p>
                        <p>{game.location}</p>
                    </>
                ) : status === "succeeded" && <p>Гра недоступна</p>}
            </section>
        </ContainerComponent>
    );
}

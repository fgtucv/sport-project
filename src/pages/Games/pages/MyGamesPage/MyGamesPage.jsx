import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectUserId } from "../../../../redux/auth/selectors.js";
import { getPlannedGamesThunk } from "../../../../redux/games/operations.js";
import {
    selectPlannedGames,
    selectPlannedStatus,
    selectPlannedError,
    // selectPlannedWakeStatus
} from "../../../../redux/games/selectors.js";
// import { setWakeStatus } from "../../../../redux/games/slice.js";
import { LoadingComponent } from "../../../../components/LoadingComponent/LoadingComponent.jsx";
import { ErrorComponent } from "../../../../components/ErrorComponent/ErrorComponent.jsx";
import { GamesNavigation } from "../../components/GamesNavigation/GamesNavigation.jsx";
import { MyEventNavigation } from "./components/MyEventNavigation/MyEventNavigation.jsx";
import { GamesPerDaysList } from "./components/GamesPerDaysList/GamesPerDaysList.jsx";
import style from "./MyGamesPage.module.scss";

export default function MyGamesPage() {
    const dispatch = useDispatch();

    const userId = useSelector(selectUserId);
    const games = useSelector(selectPlannedGames);
    const status = useSelector(selectPlannedStatus);
    // const wakeStatus = useSelector(selectPlannedWakeStatus);
    const error = useSelector(selectPlannedError);
    const count = status === "succeeded" ? games.length : undefined;

    useEffect(() => {
        if (userId) dispatch(getPlannedGamesThunk(userId));
    }, [dispatch, userId]);

    return (
        <section className={style.page}>
            <GamesNavigation count={count} />
            <MyEventNavigation count={count} />
            {(status === "idle" || status === "loading") && <LoadingComponent title="Завантажуємо ваші ігри…" />}
            {status === "failed" && (
                <ErrorComponent title="Не вдалося завантажити ігри" error={error}
                    onRetry={() => dispatch(getPlannedGamesThunk(userId))}
                />
            )}
            {count === 0 && <p>Поки що немає запланованих ігор.</p>}
            {count > 0 && <GamesPerDaysList games={games} />}
        </section>
    );
}

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getUpcomingGamesThunk } from "../../../../redux/games/operations.js";
import { getGamesPlayersThunk } from "../../../../redux/players/operations.js";
import { selectAuthSession } from "../../../../redux/auth/selectors.js";
import {
    selectUpcomingStatus,
    selectUpcomingError,
    selectUpcomingVisibleGames
} from "../../../../redux/games/selectors.js";

import { LoadingComponent } from "../../../../components/LoadingComponent/LoadingComponent.jsx";
import { ErrorComponent } from "../../../../components/ErrorComponent/ErrorComponent.jsx";
import { GameItemComponent } from "../GameItemComponent/GameItemComponent.jsx";

import style from "./GamesSection.module.scss";

export const GamesSection = () => {
    const dispatch = useDispatch();

    const isAuth = !!useSelector(selectAuthSession);
    const games = useSelector(selectUpcomingVisibleGames);
    const status = useSelector(selectUpcomingStatus);
    const error = useSelector(selectUpcomingError);

    const gamesIds = games.map(game => game.id);

    useEffect(() => { dispatch(getUpcomingGamesThunk()) }, [dispatch]);
    useEffect(() => {
        if (isAuth) dispatch(getGamesPlayersThunk(gamesIds));
    }, [gamesIds]);

    return (
        <section className={style.listRegion} aria-label="Список ігор">
            {(status === 'idle' || status === 'loading') && <LoadingComponent title="Завантажуємо ігри…" />}
            {status === 'failed' && (
                <ErrorComponent
                    title="Не вдалося завантажити ігри"
                    error={error}
                    onRetry={() => dispatch(getUpcomingGamesThunk())}
                />
            )}
            {status === 'succeeded' && games.length === 0 && (
                <p className={style.status}>Ігор за цим фільтром поки немає.</p>
            )}

            {status === 'succeeded' && games.length > 0 && (
                <ul className={style.games}>
                    {games.map((game) => (
                        <GameItemComponent
                            key={game.id}
                            obj={game}
                        />
                    ))}
                </ul>
            )}
        </section>
    );
};
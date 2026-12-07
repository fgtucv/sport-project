import { LoadingComponent } from "../../components/LoadingComponent/LoadingComponent.jsx";
import { ErrorComponent } from "../../components/ErrorComponent/ErrorComponent.jsx";
import { useEffect, useState, useMemo } from "react";

import { useDispatch, useSelector } from "react-redux";

import { getUpcomingGamesThunk } from "../../redux/slices/gamesSlice/gamesThunks.js";
import {
    selectUpcomingGames,
    selectUpcomingStatus,
    selectUpcomingError
} from "../../redux/slices/gamesSlice/selectors.js";

import { ContainerComponent } from "../../components/ContainerComponent/ContainerComponent.jsx";
import { MainTitleComponent } from "../../components/MainTitleComponent/MainTitleComponent.jsx";
import { DateItemComponent } from "./components/DateItemComponent/DateItemComponent.jsx";
import { GameItemComponent } from "./components/GameItemComponent/GameItemComponent.jsx";

import { TEXT_DATA, SPORT_FILTERS, getUpcomingDays } from "./HomePage.constants.js";

import style from "./HomePage.module.scss";

const gamesWord = (n) => {
    const last = n % 10;
    const lastTwo = n % 100;
    if (lastTwo >= 11 && lastTwo <= 14) return "ігор";
    if (last === 1) return "гра";
    if (last >= 2 && last <= 4) return "гри";
    return "ігор";
};

export default function HomePage() {
    const dispatch = useDispatch();

    const [category, setCategory] = useState("all");

    const games = useSelector(selectUpcomingGames);
    const status = useSelector(selectUpcomingStatus);
    const error = useSelector(selectUpcomingError);

    const days = useMemo(() => getUpcomingDays(14), []);

    useEffect(() => { dispatch(getUpcomingGamesThunk()) }, [dispatch]);

    const filteredGames = useMemo(() => {
        if (category === "all") return games;

        return games.filter(
            (game) => String(game.sport ?? game.sportType ?? "").toLowerCase() === category
        );
    }, [category, games]);

    return (
        <section className={style.main}>
            <ContainerComponent>
                <MainTitleComponent text={TEXT_DATA} />

                <div className={style.filter}>
                    <div className={style.filterButtons} role="group" aria-label="Вид спорту">
                        {SPORT_FILTERS.map((item) => (
                            <button
                                key={item.value}
                                type="button"
                                className={`${style.filterBtn} ${category === item.value ? style.filterBtnActive : ""}`}
                                aria-pressed={category === item.value}
                                onClick={() => setCategory(item.value)}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {status === 'succeeded' && (
                        <span className={style.filterCount}>
                            Знайдено {filteredGames.length} {gamesWord(filteredGames.length)}
                        </span>
                    )}
                </div>

                <ul className={style.mainDates}>
                    {days.map((day) => (
                        <DateItemComponent day={day} key={day.id} />
                    ))}
                </ul>

                <div className={style.placeholder}>Вибір дня поки недоступний: функцію треба додати.</div>

                <section className={style.listRegion} aria-label="Список ігор">
                    {(status === 'idle' || status === 'loading') && <LoadingComponent title="Завантажуємо ігри…" />}
                    {status === 'failed' && (
                        <ErrorComponent
                            title="Не вдалося завантажити ігри"
                            error={error}
                            onRetry={() => dispatch(getUpcomingGamesThunk())}
                        />
                    )}
                    {status === 'succeeded' && filteredGames.length === 0 && (
                        <p className={style.status}>Ігор за цим фільтром поки немає.</p>
                    )}

                    {status === 'succeeded' && filteredGames.length > 0 && (
                        <ul className={style.games}>
                            {filteredGames.map((game) => (
                                <GameItemComponent
                                    key={game.id}
                                    obj={game}
                                />
                            ))}
                        </ul>
                    )}
                </section>
            </ContainerComponent>
        </section>
    );
}

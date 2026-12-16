import { useState, useMemo } from "react";
import { useSelector } from "react-redux";

import {
    selectUpcomingGames,
    selectUpcomingStatus,
} from "../../redux/games/selectors.js";

import { GamesSection } from "./components/GamesSection/GamesSection.jsx";
import { ContainerComponent } from "../../components/ContainerComponent/ContainerComponent.jsx";
import { MainTitleComponent } from "../../components/MainTitleComponent/MainTitleComponent.jsx";
import { DateItemComponent } from "./components/DateItemComponent/DateItemComponent.jsx";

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

    const [category, setCategory] = useState("all");

    const games = useSelector(selectUpcomingGames);
    const status = useSelector(selectUpcomingStatus);

    const days = useMemo(() => getUpcomingDays(14), []);

    const filteredGames = useMemo(() => {
        if (category === "all") return games;

        return games.filter(
            (game) => String(game.sport ?? game.sportType ?? "").toLowerCase() === category
        );
    }, [category, games]);

    return (
        <section className={style.main}>
            <ContainerComponent>
                <div>
                    <MainTitleComponent text={TEXT_DATA} />
                </div>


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

                <GamesSection/>
            </ContainerComponent>
        </section>
    );
}

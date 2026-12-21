import { GamesList } from "../../../../components/GamesList/GamesList.jsx";
import style from "./GamesPerDaysList.module.scss";

export const GamesPerDaysList = ({ games }) => {
    const today = new Date();
    const days = new Map();
    const sorted = [...games].sort((a, b) => Date.parse(a.started_at) - Date.parse(b.started_at));
    for (const game of sorted) {
        const date = new Date(game.started_at);
        const day = date.setHours(0, 0, 0, 0);
        if (!days.has(day)) days.set(day, []);
        days.get(day).push(game);
    }

    return (
        <ul className={style.days}>
            {Array.from(days, ([day, items]) => {
                const date = new Date(day);
                const label = date.toDateString() === today.toDateString() ? "Сьогодні"
                    : date.toLocaleDateString("uk-UA", {
                        day: "numeric", month: "long",
                        year: date.getFullYear() === today.getFullYear() ? undefined : "numeric"
                    });
                return (
                    <li key={day}>
                        <h3>{label}</h3>
                        <GamesList games={items} />
                    </li>
                );
            })}
        </ul>
    );
};

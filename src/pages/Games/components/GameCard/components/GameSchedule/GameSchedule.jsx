import style from "./GameSchedule.module.scss";

const sports = { tennis: "Теніс", padel: "Падель", squash: "Сквош" };

export const GameSchedule = ({ game }) => (
    <div className={style.date}>
        <time dateTime={game.started_at}>
            {new Date(game.started_at).toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" })}
        </time>
        <span>{sports[game.sport] ?? game.sport}, {game.duration_time} хв</span>
    </div>
);

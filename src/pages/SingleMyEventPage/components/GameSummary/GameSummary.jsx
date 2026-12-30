import style from "./GameSummary.module.scss";

export function GameSummary({ game, start, capacity }) {
    const summary = [
        ["Дата", start.toLocaleDateString("uk-UA", { day: "numeric", month: "long" })],
        ["Початок", start.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" })],
        ["Тривалість", `${game.duration_time} хв`],
        ["Учасники", capacity],
        ["Ціна", `${game.price} ${game.currency ?? "€"}`],
    ];

    return (
        <dl className={style.summary}>
            {summary.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
        </dl>
    );
}

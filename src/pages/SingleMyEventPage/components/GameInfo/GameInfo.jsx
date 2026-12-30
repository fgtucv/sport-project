import style from "./GameInfo.module.scss";

export function GameInfo({ game, sport, type }) {
    return (
        <section>
            <h2>Про гру</h2>
            <dl className={style.info}>
                <dt>Вид спорту</dt><dd>{sport}</dd>
                <dt>Тип гри</dt><dd>{type}</dd>
                <dt>Майданчик</dt><dd>{game.location}</dd>
                <dt>Корт</dt><dd>{game.court || "Не вказано"}</dd>
            </dl>
        </section>
    );
}

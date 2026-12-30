import style from "./PlayerLevels.module.scss";

export function PlayerLevels({ game }) {
    return (
        <section>
            <h2>Рівень гравців</h2>
            <dl className={style.levels}>
                <div><dt>Мінімальний рівень</dt><dd>{game.level_min ?? "Не вказано"}</dd></div>
                <div><dt>Максимальний рівень</dt><dd>{game.level_max ?? "Не вказано"}</dd></div>
                <div><dt>Строгий рівень</dt><dd>{game.strict_level ? "Так" : "Ні"}</dd></div>
            </dl>
        </section>
    );
}

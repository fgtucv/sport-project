export function GameResult({ game, upcoming }) {
    return (
        <section>
            <h2>Результат гри</h2>
            <strong>{game.score?.length ? game.score.join(" · ") : "Результат ще не додано"}</strong>
            {game.winning_team && <p>Перемогла команда {game.winning_team}</p>}
            {!game.score?.length && upcoming && <p>Рахунок і переможець з’являться після завершення гри.</p>}
        </section>
    );
}

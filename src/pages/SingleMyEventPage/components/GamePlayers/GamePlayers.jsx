import { Player } from "../Player/Player.jsx";
import shared from "../shared.module.scss";
import style from "./GamePlayers.module.scss";

export function GamePlayers({ players, status, capacity, hostId, userId, onRetry }) {
    return (
        <section>
            <div className={shared.row}><h2>Учасники</h2><span>{capacity}</span></div>
            {status === "failed" ? (
                <button className={style.retry} onClick={onRetry}>
                    Завантажити учасників ще раз
                </button>
            ) : status !== "succeeded" ? <p>Завантажуємо учасників…</p> : (
                <ul>{players.map(player => (
                    <Player key={player.user_id} player={player} hostId={hostId} userId={userId} />
                ))}</ul>
            )}
        </section>
    );
}

import { LeaveGameButton } from "./LeaveGameButton.jsx";
import { GameSchedule } from "./components/GameSchedule/GameSchedule.jsx";
import { GameLocationAndPlayers } from "./components/GameLocationAndPlayers/GameLocationAndPlayers.jsx";
import { GameStatusBadge } from "./components/GameStatusBadge/GameStatusBadge.jsx";
import { GameDetailsLink } from "./components/GameDetailsLink/GameDetailsLink.jsx";
import style from "./GameCard.module.scss";

export const GameCard = ({ game }) => {
    const capacity = game.max_players ?? 4;

    return (
        <li className={style.card}>
            <GameSchedule game={game} />
            <GameLocationAndPlayers game={game} capacity={capacity} />
            <GameStatusBadge full={game.players_count >= capacity} />
            <div className={style.actions}>
                <LeaveGameButton gameId={game.id} className={style.leave}>Покинути</LeaveGameButton>
                <GameDetailsLink game={game} />
            </div>
        </li>
    );
};

import userNotFound from "../../assets/userNotFound.svg";

import style from "./PlayerItem.module.scss";

export const PlayerItem = ({ player, status, gameId }) => {
    return (
        <li className={style.player} key={`${gameId}-${player.user_id}`}>
            <img
                className={style.playerAvatar}
                src={player.profiles?.avatar_url || userNotFound}
                alt={`Гравець: ${player.profiles?.nickname}`}
                onError={(event) => {
                    event.target.onerror = null
                    event.target.src = userNotFound
                }}
            />
        </li>
    );
};
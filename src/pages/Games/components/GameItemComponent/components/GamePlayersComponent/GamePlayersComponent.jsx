import { AuthPrompt } from "../../../../../../components/AuthPrompt/AuthPrompt.jsx";
import { useSelector } from "react-redux";
import { selectAuthSession } from "../../../../../../redux/auth/selectors.js";
import {
    selectGamePlayers,
    selectGamePlayersStatus
} from "../../../../../../redux/players/selectors.js";
import { PlayersComponent } from "../../../../../../components/PlayersComponent/PlayersComponent.jsx";
import style from "./GamePlayersComponent.module.scss";

export const GamePlayersComponent = ({ gameId, maxPlayers }) => {

    const isAuth = !!useSelector(selectAuthSession);
    const players = useSelector((s) => selectGamePlayers(s, gameId));
    const status = useSelector((s) => selectGamePlayersStatus(s, gameId));

    if (!isAuth) return <div className={style.gamePlayers}><AuthPrompt /></div>;

    return (
        <div className={style.gamePlayers}>
            <PlayersComponent gameId={gameId} />
            {status === "succeeded" && (
                <span className={style.gamePlayersCount}>{players.length} / {maxPlayers} гравців</span>
            )}
        </div>
    );
};
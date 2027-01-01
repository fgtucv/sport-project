import { AuthPrompt } from "../../../../../../components/AuthPrompt/AuthPrompt.jsx";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGamePlayersThunk } from "../../../../../../redux/players/operations.js";
import { selectAuthSession } from "../../../../../../redux/auth/selectors.js";
import {
    selectGamePlayers,
    selectGamePlayersStatus
} from "../../../../../../redux/players/selectors.js";
import { PlayersComponent } from "../../../../../../components/PlayersComponent/PlayersComponent.jsx";
import style from "./GamePlayersComponent.module.scss";

export const GamePlayersComponent = ({ gameId, maxPlayers }) => {
    const dispatch = useDispatch();

    const isAuth = !!useSelector(selectAuthSession);
    const players = useSelector((s) => selectGamePlayers(s, gameId));
    const status = useSelector((s) => selectGamePlayersStatus(s, gameId));

    useEffect(() => {
        if (isAuth) {
            dispatch(getGamePlayersThunk(gameId))
        };
    }, [dispatch, gameId, isAuth]);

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
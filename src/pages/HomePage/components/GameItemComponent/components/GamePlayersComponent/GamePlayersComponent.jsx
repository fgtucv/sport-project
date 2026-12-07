import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { getGamePlayersThunk } from "../../../../../../redux/slices/playersSlice/playersThunks.js";

import { selectGamePlayers, selectGamePlayersStatus } from "../../../../../../redux/slices/playersSlice/selectors.js";

import { PlayersComponent } from "../../../../../../components/PlayersComponent/PlayersComponent.jsx";

import style from "./GamePlayersComponent.module.scss";

export const GamePlayersComponent = ({ gameId, maxPlayers }) => {
    const dispatch = useDispatch();

    const players = useSelector((s) => selectGamePlayers(s, gameId));
    const status = useSelector((s) => selectGamePlayersStatus(s, gameId));

    useEffect(() => { dispatch(getGamePlayersThunk(gameId)) }, [dispatch, gameId]);

    return (
        <div className={style.gamePlayers}>
            <PlayersComponent gameId={gameId} />
            {status === "succeeded" && (
                <span className={style.gamePlayersCount}>{players.length} / {maxPlayers} гравців</span>
            )}
        </div>
    );
};
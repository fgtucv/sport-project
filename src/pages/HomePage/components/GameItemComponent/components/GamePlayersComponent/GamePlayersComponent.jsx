import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { getGamePlayersThunk } from "../../../../../../redux/slices/playersSlice/playersThunks.js";

import { PlayersComponent } from "../../../../../../components/PlayersComponent/PlayersComponent.jsx";

import style from "./GamePlayersComponent.module.scss";

export const GamePlayersComponent = ({ gameId, maxPlayers }) => {
    const dispatch = useDispatch();

    const players = useSelector((s) => s.players.playersPerGames[gameId]?.players);

    useEffect(() => { dispatch(getGamePlayersThunk(gameId)) }, [dispatch, gameId]);

    const playersCount = (players || []).length;

    return (
        <div className={style.gamePlayers}>
            <PlayersComponent gameId={gameId} />
            <span className={style.gamePlayersCount}>{playersCount} / {maxPlayers} гравців</span>
        </div>
    );
};
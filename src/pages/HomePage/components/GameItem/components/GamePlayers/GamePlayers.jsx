import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { getGamePlayersThunk } from "../../../../../../redux/slices/playersSlice/playersThunks.js";

import { Players } from "../../../../../../components/Players/Players.jsx";

import userNotFound from "../../../../../../assets/userNotFound.svg";

import style from "./GamePlayers.module.scss";

export const GamePlayers = ({ gameId, maxPlayers }) => {
    const dispatch = useDispatch();

    const players = useSelector((s) => s.players.playersPerGames[gameId]?.players);

    useEffect(() => { dispatch(getGamePlayersThunk(gameId)) }, []);

    const playersCount = (players || []).length;

    return (
        <div className={style.gamePlayers}>
            <Players gameId={gameId} maxPlayers={maxPlayers}/>
            <span className={style.gamePlayersCount}>{playersCount} / {maxPlayers} гравців</span>
        </div>
    );
};
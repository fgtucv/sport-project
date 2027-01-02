import { createAsyncThunk } from "@reduxjs/toolkit";
import { getGamesPlayersService } from "../../api/services/players.js";

export const getGamesPlayersThunk = createAsyncThunk(
    "players/getGamesPlayersThunk",
    (gameIds) => getGamesPlayersService(gameIds),
    { condition: (gameIds) => gameIds.length > 0 }
);

export const getGamePlayersThunk = (gameId) => getGamesPlayersThunk([gameId]);

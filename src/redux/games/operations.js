import { createAsyncThunk } from "@reduxjs/toolkit";

import {
    getUpcomingGamesService,
    getPastGamesService,
    getPlannedGamesService,
    leaveFromGameService
} from "../../api/services/games.js";

export const getUpcomingGamesThunk = createAsyncThunk("games/getGamesThunk", () => {
    return getUpcomingGamesService();
});

export const getPastGamesThunk = createAsyncThunk("games/getPastGamesThunk", (playerId) => {
    return getPastGamesService(playerId);
});

export const getPlannedGamesThunk = createAsyncThunk("games/getPlannedGamesThunk", (playerId) => {
    return getPlannedGamesService(playerId);
});

export const leaveFromGameThunk = createAsyncThunk("games/leaveFromGameThunk",
    ({ gameId, userId }) => {
        return leaveFromGameService(gameId, userId)
    }
)
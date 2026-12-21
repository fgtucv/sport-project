import { createAsyncThunk } from "@reduxjs/toolkit";

import {
    getUpcomingGamesService,
    getPastGamesService,
    getPlannedGamesService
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
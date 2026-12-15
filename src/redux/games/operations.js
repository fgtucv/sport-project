import { createAsyncThunk } from "@reduxjs/toolkit";

import { getUpcomingGamesService, getPastGamesService } from "../../api/services/games.js";

export const getUpcomingGamesThunk = createAsyncThunk("games/getGamesThunk", () => {
    return getUpcomingGamesService();
});

export const getPastGamesThunk = createAsyncThunk("games/getPastGamesThunk", (playerId) => {
    console.log(playerId)
    return getPastGamesService(playerId);
});
import { createSlice } from "@reduxjs/toolkit";

import { getUpcomingGamesThunk, getPastGamesThunk } from "./operations.js";

const initialState = {
    upcoming: {
        games: [],
        filters: { sport: 'all' },
        status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
        error: null,
    },
    past: {
        games: [],
        filter: null,
        status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
        error: null,
    },
};

const gamesSlice = createSlice({
    name: "games",
    initialState,
    reducers: {
        setFilterAction: (state, { payload }) => {
            const { filter, value } = payload

            state.upcoming.filters[filter] = value
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getUpcomingGamesThunk.pending, ({ upcoming }) => {
                upcoming.status = 'loading'
                upcoming.error = null
            })
            .addCase(getUpcomingGamesThunk.fulfilled, ({ upcoming }, { payload }) => {
                upcoming.games = payload
                upcoming.error = null
                upcoming.status = 'succeeded'
            })
            .addCase(getUpcomingGamesThunk.rejected, ({ upcoming }, { error }) => {
                upcoming.error = error.message || "Не вдалося завантажити ігри"
                upcoming.status = 'failed'
            })

            .addCase(getPastGamesThunk.pending, ({ past }) => {
                past.status = 'loading'
                past.error = null
            })
            .addCase(getPastGamesThunk.fulfilled, ({ past }, { payload }) => {
                past.games = payload
                past.error = null
                past.status = 'succeeded'
            })
            .addCase(getPastGamesThunk.rejected, ({ past }, { error }) => {
                past.error = error.message || "Не вдалося завантажити ігри"
                past.status = 'failed'
            })
    },
});

export const gamesReducers = gamesSlice.reducer;
export const { setFilterAction } = gamesSlice.actions;
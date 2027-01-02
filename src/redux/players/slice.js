import { createSlice } from "@reduxjs/toolkit";
import { signOutThunk } from "../auth/operations.js";
import { getGamePlayersThunk } from "./operations.js";

const initialState = {
    playersPerGames: {},
};

const playersSlice = createSlice({
    name: "players",
    initialState,
    extraReducers: (builder) => {
        builder
            .addCase(getGamePlayersThunk.pending, (state, action) => {
                const gameId = action.meta.arg;
                state.playersPerGames[gameId] = {
                    players: [],
                    status: "loading", // 'idle' | 'loading' | 'succeeded' | 'failed'
                    error: null,
                }
            })
            .addCase(getGamePlayersThunk.fulfilled, (state, { payload }) => {
                const { gameId, players } = payload;

                state.playersPerGames[gameId] = {
                    players,
                    status: "succeeded",
                    error: null,
                }
            })
            .addCase(getGamePlayersThunk.rejected, (state, { meta, error }) => {
                state.playersPerGames[meta.arg] = {
                    players: [],
                    status: "failed",
                    error: error.message ?? "Не вдалося завантажити гравців",
                };
            })

            .addCase(signOutThunk.fulfilled, () => initialState)
    },
});

export const playersReducer = playersSlice.reducer;
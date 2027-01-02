import { createSlice } from "@reduxjs/toolkit";
import { signOutThunk } from "../auth/operations.js";
import { getGamesPlayersThunk } from "./operations.js";

const initialState = {
    playersPerGames: {},
    requests: {},
};

const playersSlice = createSlice({
    name: "players",
    initialState,
    extraReducers: (builder) => {
        builder
            .addCase(getGamesPlayersThunk.pending, (state, { meta }) => {
                for (const id of meta.arg) {
                    state.requests[id] = { status: "loading", requestId: meta.requestId };
                }
            })
            .addCase(getGamesPlayersThunk.fulfilled, (state, { payload, meta }) => {
                const grouped = {};
                for (const item of payload) {
                    (grouped[item.game_id] ??= []).push(item);
                }

                for (const id of meta.arg) {
                    if (state.requests[id]?.requestId !== meta.requestId) continue;
                    state.playersPerGames[id] = grouped[id] ?? [];
                    state.requests[id] = { status: "succeeded" };
                }
            })
            .addCase(getGamesPlayersThunk.rejected, (state, { error, meta }) => {
                for (const id of meta.arg) {
                    if (state.requests[id]?.requestId !== meta.requestId) continue;
                    state.requests[id] = {
                        status: "failed",
                        error: error.message ?? "Не вдалося завантажити гравців",
                    };
                }
            })
            .addCase(signOutThunk.fulfilled, () => initialState);
    },
});

export const playersReducer = playersSlice.reducer;

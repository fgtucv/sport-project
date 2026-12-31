import { createSlice } from "@reduxjs/toolkit";

import { getProfileThunk, signOutThunk } from "./operations.js";

const initialState = {
    profile: null,
    session: null,
    initialized: false,
    isSigningOut: false,

    profileError: null,
    profileStatus: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setSession: (state, { payload }) => {
            if (state.session?.user?.id !== payload?.user?.id) {
                state.profile = null;
                state.profileStatus = "idle";
                state.profileError = null;
            }

            state.session = payload;
            state.initialized = true;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(signOutThunk.pending, (state) => {
                state.isSigningOut = true;
            })
            .addCase(signOutThunk.fulfilled, () => ({ ...initialState, initialized: true }))
            .addCase(signOutThunk.rejected, (state) => {
                state.isSigningOut = false;
            })
            .addCase(getProfileThunk.pending, (state) => {
                state.profileStatus = "loading"
                state.profileError = null
            })
            .addCase(getProfileThunk.fulfilled, (state, { payload, meta }) => {
                if (state.session?.user?.id !== meta.arg) return;
                state.profile = payload
                state.profileStatus = "succeeded"
                state.profileError = null
            })
            .addCase(getProfileThunk.rejected, (state, { error, meta }) => {
                if (state.session?.user?.id !== meta.arg) return;
                state.profileError = error.message ?? "Не вдалося завантажити профіль"
                state.profileStatus = "failed"
                state.profile = null
            })
    }
});

export const { setSession } = authSlice.actions;
export const authReducer = authSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";
import { signOutThunk } from "../auth/operations.js";
import { createEventThunk } from "./operations.js";

const initialFormState = {
    sport: "padel",
    type: "game",
    location: "",
    court: null,
    started_at_date: "",
    started_at_time: "",
    duration_time: 120,
    price: 0,
    max_players: 4,
    level_min: 1,
    strict_level: false,
};

const initialState = {
    form: { ...initialFormState },
    players: [],
    error: null,
    playersError: null,
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
};

const createEventSlice = createSlice({
    name: "create",
    initialState,
    reducers: {
        setSport: (state, { payload }) => { state.form.sport = payload },
        setType: (state, { payload }) => { state.form.type = payload },
        setLocation: (state, { payload }) => { state.form.location = payload },
        setLocationUrl: (state, { payload }) => { state.form.location_url = payload },
        setCourt: (state, { payload }) => { state.form.court = payload },
        setStartDate: (state, { payload }) => { state.form.started_at_date = payload },
        setStartTime: (state, { payload }) => { state.form.started_at_time = payload },
        setDuration: (state, { payload }) => { state.form.duration_time = payload },
        setPrice: (state, { payload }) => { state.form.price = payload },
        setMaxPlayers: (state, { payload }) => { state.form.max_players = payload },
        setMinLevel: (state, { payload }) => { state.form.level_min = payload },
        setStrict: (state, { payload }) => { state.form.strict_level = payload },

        addPlayerAction: (state, { payload }) => {
            state.players = [...state.players, { id: payload.id, nickname: payload.nickname, team: null }]
        },
        deletePlayerAction: (state, { payload }) => {
            state.players = state.players.filter((p) => p.nickname !== payload)
        },
        changePlayerAction: (state, { payload }) => {
            const newPlayers = state.players.map((p) => {
                if (p.nickname !== payload.nickname) return p;

                return { ...p, team: payload.team };
            })

            state.players = newPlayers
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createEventThunk.pending, (state) => {
                state.status = "loading";
                state.error = null;
                state.playersError = null;
            })
            .addCase(createEventThunk.fulfilled, (state) => {
                state.form = initialFormState;
                state.players = [];
                state.status = "succeeded";
            })
            .addCase(createEventThunk.rejected, (state, { error }) => {
                state.status = "failed";
                state.error = error.message ?? "Не вдалося створити гру";
            })
            .addCase(signOutThunk.fulfilled, () => initialState)
    },
});

export const {
    setSport,
    setType,
    setLocation,
    setLocationUrl,
    setCourt,
    setStartTime,
    setStartDate,
    setDuration,
    setPrice,
    setMaxPlayers,
    setMinLevel,
    setStrict,
    addPlayerAction,
    deletePlayerAction,
    changePlayerAction,
} = createEventSlice.actions;
export const createEventReducer = createEventSlice.reducer;
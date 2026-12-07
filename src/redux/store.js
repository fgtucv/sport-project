import { configureStore } from "@reduxjs/toolkit";

import { gamesReducers } from "./games/slice.js";
import { authReducer } from "./auth/slice.js";
import { playersReducer } from "./players/slice.js";
import { createEventReducer } from "./create/slice.js";

export const store = configureStore({
    reducer: {
        games: gamesReducers,
        auth: authReducer,
        players: playersReducer,
        create: createEventReducer,
    }
});
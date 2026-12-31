import { createAsyncThunk } from "@reduxjs/toolkit";

import { getProfileService,signOutService } from "../../api/services/auth.js";

export const getProfileThunk = createAsyncThunk("auth/getProfileThunk", (action) => {
    return getProfileService(action);
});

export const signOutThunk = createAsyncThunk("auth/signOutThunk", () => {
    return signOutService()
});
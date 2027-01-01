import { createAsyncThunk } from "@reduxjs/toolkit";

import { createGameService } from "../../api/services/games.js";

function toTimestampTz(date, time) {
    if (!date || !time) return undefined;

    const [year, month, day] = date.split("-").map(Number);
    const [hours, minutes] = time.split(":").map(Number);
    return new Date(year, month - 1, day, hours, minutes).toISOString();
}

export const createEventThunk = createAsyncThunk("create/submitEvent", (hostId, { getState }) => {
    const { create } = getState();
    const { form, players } = create;

    return  createGameService({
        host_id: hostId,
        sport: form.sport,
        type: form.type,
        location: form.location,
        court: form.court,
        started_at: toTimestampTz(form.started_at_date, form.started_at_time),
        duration_time: form.duration_time,
        price: form.price,
        currency: "€",
        max_players: form.max_players,
        level_min: form.level_min,
        strict_level: form.strict_level,
    }, players.map(player => player.id));
});

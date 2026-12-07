import { createAsyncThunk } from "@reduxjs/toolkit";

import { createGameService } from "../../../api/services/gamesServices.js";
import { addPaleyerSrvice } from "../../../api/services/playersServices.js";

function toTimestampTz(date, time) {
    if (!date || !time) return undefined;

    const [year, month, day] = date.split("-").map(Number);
    const [hours, minutes] = time.split(":").map(Number);
    return new Date(year, month - 1, day, hours, minutes).toISOString();
}

export const createEventThunk = createAsyncThunk("create/submitEvent", async (_, { getState }) => {
    const { auth, create } = getState();
    const hostId = auth.session?.user?.id;
    if (!hostId) throw new Error("Увійдіть, щоб створити гру");

    const { form, players } = create;
    const { gameId } = await createGameService({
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
    });

    if (players.length === 0) return { playersAdded: false, playersError: null };

    try {
        await addPaleyerSrvice(players, gameId.id);
        return { playersAdded: true, playersError: null };
    } catch (error) {
        return {
            playersAdded: false,
            playersError: error.message ?? "Не вдалося додати гравців",
        };
    }
}, {
    condition: (_, { getState }) => getState().create.status !== "loading",
});

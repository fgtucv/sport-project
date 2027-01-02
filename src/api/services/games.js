import { supabase } from "../supabase.js";

export async function getUpcomingGamesService() {
    const { data, error } = await supabase
        .from("games_with_counts")
        .select("*")
        .gt("started_at", new Date().toISOString());

    if (error) throw new Error(error.message || "Помилка");

    return data;
};

export async function getPastGamesService(playerId) {
    const { data: rows, error: playersError } = await supabase
        .from("game_players")
        .select("game_id")
        .eq("user_id", playerId);

    if (playersError) throw new Error(playersError.message || "Помилка");
    if (!rows.length) return [];

    const gameIds = rows.map(({ game_id }) => game_id);

    const { data, error } = await supabase
        .from("games_with_counts")
        .select("*")
        .in("id", gameIds)
        .lt("started_at", new Date().toISOString());

    if (error) throw new Error(error.message || "Помилка");

    return data;
};

export async function getPlannedGamesService(playerId) {
    const { data: rows, error: playersError } = await supabase
        .from("game_players")
        .select("game_id")
        .eq("user_id", playerId);

    if (playersError) throw new Error(playersError.message || "Помилка");
    if (!rows.length) return [];

    const gameIds = rows.map(({ game_id }) => game_id);

    const { data, error } = await supabase
        .from("games_with_counts")
        .select("*")
        .in("id", gameIds)
        .gt("started_at", new Date().toISOString());

    if (error) throw new Error(error.message || "Помилка");

    return data;
};

export async function joinToGameService(playerId, gameId) {
    const { error } = await supabase
        .from('game_players')
        .insert({ game_id: gameId, user_id: playerId });

    if (error?.code === "23505") throw new Error("Ви вже доєднані до цієї гри");
    if (error) throw new Error(error.message || "Невідома помилка");
};

export async function createGameService(newGame, playersIds) {
    const { error } = await supabase.rpc("create_game",
        { p_game: newGame, p_player_ids: playersIds });

    if (error?.code === "PZ001") throw new Error("Не вдалося додати всіх гравців. Гру не створено.")
    if (error) throw new Error(error.message ?? "Невідома помилка");
};

export async function leaveFromGameService(gameId, playerId) {
    const { error, count } = await supabase
        .from("game_players")
        .delete({ count: "exact" })
        .eq("game_id", gameId).eq("user_id", playerId);

    if (error) throw new Error(error.message || "Не вдалося покинути гру");
    if (count === 0) throw new Error("Не вдалося покинути гру");
};
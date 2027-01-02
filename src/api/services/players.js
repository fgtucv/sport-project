import { supabase } from "../supabase.js";

export async function getGamesPlayersService(gamesIds) {
    const { data: players, error } = await supabase
        .from('game_players')
        .select('game_id, user_id, team, profiles(id, nickname, avatar_url, first_name, last_name)')
        .in('game_id', gamesIds);

    if (error) throw new Error(error.message || "Помилка");

    return players;
};

export async function cheackPlayerService(nickname) {
    const { data, error } = await supabase
        .from('profiles')
        .select('id')
        .eq('nickname', nickname);

    if (error) throw new Error(error.message || "Помилка");
    if (!data || data.length === 0) throw new Error("Player is not found");

    return { success: true, player: { id: data[0].id, nickname } };
};

export async function addPaleyerSrvice(players, gameId) {
    const formatedPleyrs = players.map((p) => {
        return { game_id: gameId, user_id: p.id, team: p.team }
    });

    const { error } = await supabase
        .from('game_players')
        .insert(formatedPleyrs);

    if (error) throw new Error(error.message || "Помилка");

    return { success: true };
};
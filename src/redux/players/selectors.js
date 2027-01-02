const emptyPlayers = [];

export const selectGamePlayers = (state, gameId) =>
    state.players.playersPerGames[gameId] ?? emptyPlayers;

export const selectGamePlayersStatus = (state, gameId) =>
    state.players.requests[gameId]?.status ?? "idle";

export const selectGamePlayersError = (state, gameId) =>
    state.players.requests[gameId]?.error ?? null;

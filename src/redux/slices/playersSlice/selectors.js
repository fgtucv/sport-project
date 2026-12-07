export const selectGamePlayers = (state, gameId) => state.players.playersPerGames[gameId]?.players;
export const selectGamePlayersStatus = (state, gameId) => state.players.playersPerGames[gameId]?.status ?? "idle"; // 'idle' | 'loading' | 'succeeded' | 'failed'
export const selectGamePlayersError = (state, gameId) => state.players.playersPerGames[gameId]?.error ?? null;

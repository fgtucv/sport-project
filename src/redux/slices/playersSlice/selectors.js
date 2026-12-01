export const selectGamePlayers = (state, gameId) => state.players.playersPerGames[gameId]?.players;
export const selectGamePlayersStatus = (state, gameId) => state.players.playersPerGames[gameId]?.status;

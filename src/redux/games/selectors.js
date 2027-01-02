import { selectUserId } from "../auth/selectors.js";
import { createSelector } from "@reduxjs/toolkit";

// upcoming
export const selectUpcomingGames = state => state.games.upcoming.games;
export const selectUpcomingFilters = state => state.games.upcoming.filters;
export const selectUpcomingStatus = state => state.games.upcoming.status;
export const selectUpcomingError = state => state.games.upcoming.error;
// past
export const selectPastGames = state => state.games.past.games;
export const selectPastStatus = state =>
    state.games.past.userId === selectUserId(state) ? state.games.past.status : "idle";
export const selectPastError = state => state.games.past.error;
// planned
export const selectPlannedGames = state => state.games.planned.games;
export const selectPlannedStatus = state =>
    state.games.planned.userId === selectUserId(state) ? state.games.planned.status : "idle";
export const selectPlannedError = state => state.games.planned.error;

export const selectUpcomingVisibleGames = createSelector(
    [selectUpcomingGames, selectUpcomingFilters],
    (games, { sport }) => {
        let visibleGames = games;

        if (sport && sport !== "all") {
            visibleGames = games?.filter(game => game.sport === sport)
        }

        return visibleGames;
    }
);
export const selectUserId = state => state.auth.session?.user?.id;
export const selectAuthSession = state => state.auth.session;
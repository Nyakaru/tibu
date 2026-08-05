export const getFullname = (user?: any) =>
	user ? `${user.firstName} ${user.lastName}` : undefined;

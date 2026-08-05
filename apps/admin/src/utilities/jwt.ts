export const getJWTDoc = (token: string): null | any => {
	if (!token || !token.trim()) {
		return null;
	}
	const splittedToken = token.split('.');

	if (splittedToken.length !== 3) return null;
	const payload = window.atob(splittedToken[1]);

	try {
		const parsedPayload = JSON.parse(payload);

		return parsedPayload._doc;
	} catch (error) {
		return null;
	}
};

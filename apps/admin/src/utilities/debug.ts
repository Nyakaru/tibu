export const getLocalDebugToken = () => {
	const IS_BROWSER = typeof window !== 'undefined';
	const token = IS_BROWSER ? localStorage.getItem('debugToken') : null;

	return token;
};

const apiHost = process.env.NEXT_PUBLIC_API_HOST;
const socketPath = process.env.NEXT_PUBLIC_SOCKET_PATH;

if (apiHost == null) {
	throw new Error('apiHost missing');
}

export const SERVER_HOST =
	apiHost || 'https://seal-app-76inv.ondigitalocean.app';
// Needed for websockets - we need to pass only the root domain
// Let the /api/ path be included in the websocket path env var
export const BASE_URL = process.env.NEXT_PUBLIC_API_HOST as string;
export const DEFAULT_LOCATION_STRING = `29 street westlands, Nairobi, Kenya`;
export const SOCKET_PATH = socketPath;

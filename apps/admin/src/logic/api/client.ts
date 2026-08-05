import createFeathersClient, { HookContext } from '@feathersjs/feathers';
import socketio from '@feathersjs/socketio-client';
import auth, { AuthenticationClient } from '@feathersjs/authentication-client';
import io from 'socket.io-client';
import { v4 } from 'uuid';
// @logic
import { BASE_URL, SOCKET_PATH } from '@app/logic/config';
import { UserTypes } from 'shared-utils';

const IS_BROWSER = typeof window !== 'undefined';

let token = IS_BROWSER ? localStorage.getItem('connectionToken') : null;

if (!token && IS_BROWSER) {
	token = v4();
	localStorage.setItem('connectionToken', token);
}

export const connectionToken = token;

function handleUnauthenticated() {
	return (context: HookContext) => {
		const { error } = context;

		// The server is responding with 401s, that means the token is expired,
		// or invalid, etc.
		// The other case is when the socket is not connected, then we
		// do not want to reload the page, we just want to wait for the socket
		// to reconnect and reauthenticate, this is typically due to temporary
		// loss of server connection

		if (error.name === 'NotAuthenticated') {
			if (!window.location.pathname.includes('/login')) {
				window.location.reload();
			}
		}
	};
}

class AuthenticationClientAdapated extends AuthenticationClient {
	handleError(error: any, type: string) {
		if (error.code === 401 || error.code === 404) {
			const promise = this.removeAccessToken().then(() => this.reset());

			return type === 'logout'
				? promise
				: promise.then(() => Promise.reject(error));
		}

		return Promise.reject(error);
	}
}

export function createFeathers() {
	const socket = io(BASE_URL, {
		transports: ['websocket'],
		forceNew: true,
		secure: true,
		path: SOCKET_PATH,
		query: {
			connectionToken,
			apiKey: process.env.NEXT_PUBLIC_TIBU_API_KEY
		}
	});

	const feathers = createFeathersClient();

	feathers.configure(
		socketio(socket, {
			timeout: 16000
		})
	);

	feathers.configure(
		auth({
			storage: IS_BROWSER ? window.localStorage : undefined,
			storageKey: 'access-token',
			Authentication: AuthenticationClientAdapated
		})
	);

	socket.on('connect_error', () => {
		console.info('Not connected to the server');
	});

	socket.on('connect', () => {
		// eslint-disable-next-line no-console
		console.info(`CONNECTED: ${socket.connected}`);
	});

	feathers.hooks({
		before: {
			all: []
		},
		error: {
			all: [handleUnauthenticated()]
		}
	});

	return feathers;
}

const client = createFeathers();

export const getJWT = async (): Promise<string | null> =>
	client.authentication.getAccessToken();

export const destroyToken = async () => {
	try {
		await client.authentication.removeAccessToken();
	} catch (accessTokenErr) {
		// eslint-disable-next-line no-console
		console.error('removeAccessToken', accessTokenErr.message);
	}
};

export const authenticateClient = async () => {
	try {
		const result = (await client.authenticate()) as unknown as {
			accessToken: string;
			user: UserTypes.IUserRead;
			authentication: {
				payload: {
					permissions?: string[];
				};
			};
		};

		if (result != null && result.accessToken) {
			return {
				success: true,
				accessToken: result.accessToken,
				user: result.user,
				permissions: result.authentication.payload.permissions || []
			};
		}

		return { success: false };
	} catch (err) {
		return { success: false };
	}
};

export const reAuthenticateClient = async () => {
	try {
		const result = client.reAuthenticate() as unknown as {
			accessToken: string;
			user: UserTypes.IUserRead;
			authentication: {
				payload: {
					permissions?: any[];
				};
			};
		};

		if (result != null && result.accessToken) {
			return {
				success: true,
				accessToken: result.accessToken,
				user: result.user,
				permissions: result.authentication.payload.permissions || []
			};
		}

		return {
			success: false,
			accessToken: '',
			user: null,
			permissions: []
		};
	} catch (err) {
		if (err.code === 401) {
			await destroyToken();
		}
		console.error('reAuthenticateClient error:', err);

		return {
			success: false,
			accessToken: '',
			user: null,
			permissions: []
		};
	}
};

export default client;

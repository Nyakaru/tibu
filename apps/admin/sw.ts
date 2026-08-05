import { precacheAndRoute, matchPrecache } from 'workbox-precaching';
import { PrecacheEntry } from 'workbox-precaching/_types';
import { setCatchHandler } from 'workbox-routing';

declare global {
	// eslint-disable-next-line @typescript-eslint/naming-convention
	interface Window {
		__WB_MANIFEST: (string | PrecacheEntry)[];
	}
}

self.addEventListener('install', function () {
	console.log('Hello world from the Service Worker 🤙');
});

precacheAndRoute(self.__WB_MANIFEST);

// Catch routing errors, like if the user is offline
setCatchHandler(async ({ event }: any) => {
	// Return the precached offline page if a document is being requested
	if (event.request.destination === 'document') {
		return matchPrecache('/_offline');
	}

	return Response.error() as any;
});

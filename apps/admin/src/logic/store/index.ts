import { create } from 'zustand';
import { persist } from 'zustand/middleware';
// @logic/api/client
import client from '@logic/api/client';
// @local
import { uiStore, authStore } from './state';

export type TStore = uiStore.TUIStore & authStore.TAuthStore;

export const useStore = create<TStore>()(
	persist(
		(...a) => ({
			...uiStore.createUiStore(client)(...a),
			...authStore.createAuthStore(client)(...a)
		}),
		{ name: 'tibu-store' }
	)
);

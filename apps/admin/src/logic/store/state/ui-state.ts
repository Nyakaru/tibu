import { Application } from '@feathersjs/feathers';
import { StateCreator } from 'zustand';

export interface IUIData {
	mode: 'light' | 'dark';
	sidebarCollapsed: boolean;
}

export interface IUIActions {
	toggleMode: () => void;
	setSidebarCollapsed: (payload: boolean) => void;
}

export type TUIStore = IUIData & IUIActions;

export const createUiStore =
	<T extends TUIStore>(
		client: Application
	): StateCreator<T, [], [], TUIStore> =>
	(set) => ({
		sidebarCollapsed: true,
		mode: 'light',
		toggleMode: () =>
			set((state) => ({
				...state,
				mode: state.mode === 'light' ? 'dark' : 'light'
			})),
		setSidebarCollapsed: (payload: boolean) => {
			set((state) => ({
				...state,
				sidebarCollapsed: payload
			}));
		}
	});

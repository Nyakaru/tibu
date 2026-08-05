declare module '*.png';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.gif';
declare module '*.svg';

declare module 'googlemaps';
declare module 'react-google-maps/lib/constants';

declare module 'react-swipeable-views';

declare module '@sweetalert/with-react' {
	interface ISwalState {
		isOpen: boolean;
		promise: {
			resolve?(value: string): void;
			reject?(): void;
		};
		actions: {
			[namespace: string]: {
				value?: string | any;
				closeModal?: boolean;
			};
		};
		timer: number;
	}
	interface IActionOptions {
		[buttonNamespace: string]: {
			value?: string;
			closeModal?: boolean;
		};
	}
	declare let state: ISwalState;
	declare const resetState: () => void;
	declare const setActionValue: (opts: string | IActionOptions) => void;
	declare const setActionOptionsFor: (
		buttonKey: string,
		{
			closeModal
		}?: {
			closeModal?: boolean;
		}
	) => void;
	declare type TSwalParams = (string | Partial<SwalOptions>)[];

	export interface ISweetAlert {
		(...params: TSwalParams): Promise<any>;
		close(namespace?: string): void;
		getState?(): ISwalState;
		setActionValue?(opts: string | IActionOptions): void;
		stopLoading?(): void;
		setDefaults?(opts: any): void;
	}

	declare const swal: ISweetAlert;

	export default swal;
}

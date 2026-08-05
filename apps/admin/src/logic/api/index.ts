import axios, { AxiosResponse } from 'axios';
// @local
import client, { getJWT } from './client';

type TStringNumber = string | number;

export type TSubQuery = {
	$in?: TStringNumber[];
	$nin?: TStringNumber[];
	$lt?: number | Date;
	$lte?: number | Date;
	$gt?: number | Date;
	$gte?: number | Date;
	$ne?: TStringNumber[];
	$iLike?: string | number;
	$contains?: TStringNumber[];
};

type TEntityFieldQueries<T> = {
	[key in keyof Partial<T>]:
		| TSubQuery
		| boolean
		| number
		| string
		| null
		| string[];
};

type TQueryValueType = TSubQuery | boolean | number | string;

type TSelect<T> = keyof T;

export type TQuery<T> = TEntityFieldQueries<T> & {
	$limit?: number;
	$skip?: number;
	$sort?: { [key in keyof Partial<T>]: 1 | -1 };
	$select?: TSelect<T>[];
	$or?: { [key in keyof Partial<T>]: TQueryValueType }[];
	$search?:
		| { [key in keyof Partial<T>]: string | undefined }
		| { like: string | undefined };
	$loadEager?: string[];
};

export type TApiEndPoints =
	| 'auth/request-new-password'
	| 'auth/update-password'
	| 'auth/set-new-password'
	| 'auth/verify'
	| 'auth/verify-email-token'
	| 'auth/unsubscribe'
	| 'auth/verify-code'
	| 'authentication'
	| 'patient-registrations'
	| 'users'
	| 'permissions'
	| 'encounter'
	| 'patient-triage'
	| 'symptoms'
	| 'patient-review-systems'
	| 'complaints'
	| 'medical-history'
	| 'organisations'
	| 'branches'
	| 'examination-systems';

interface IUploadParams {
	fileName: string;
	file: Blob;
	progressUpdate?: (progress: number) => void;
}

export const uploadFile = async ({
	fileName,
	file,
	progressUpdate
}: IUploadParams) => {
	try {
		const token = await getJWT();

		const config = {
			headers: {
				Authorization: `Bearer ${token}`,
				apiKey: process.env.NEXT_PUBLIC_TIBU_API_KEY as string
			},
			onUploadProgress: (progressEvent: {
				loaded: number;
				total: number;
			}) => {
				const percentCompleted = Math.round(
					(progressEvent.loaded * 100) / progressEvent.total
				);

				if (progressUpdate) {
					progressUpdate(percentCompleted);
				}
			}
		};

		const formData = new FormData();

		formData.append('uri', file, fileName);

		const uploadResult: AxiosResponse<{ url: string }> = await axios.post(
			`${process.env.NEXT_PUBLIC_API_HOST}/uploads`,
			formData,
			config
		);

		return { success: true, url: uploadResult.data.url };
	} catch (err) {
		// eslint-disable-next-line no-console
		console.error(
			'UPLOAD ERR',
			`${process.env.NEXT_PUBLIC_API_HOST}/uploads`,
			err
		);

		return { success: false, url: null };
	}
};

export const deleteFile = async ({ url }: { url: string }) => {
	try {
		const result = await client
			.service('uploads')
			.remove(url.substring(url.lastIndexOf('/') + 1));

		return { success: true, id: result };
	} catch (err) {
		// eslint-disable-next-line no-console
		console.error(
			'UPLOAD ERR',
			`${process.env.NEXT_PUBLIC_API_HOST}/uploads`,
			err
		);

		return { success: false, url: null };
	}
};

const handleError = (err: Error) => {
	// eslint-disable-next-line no-console
	console.error('API Error::', err);
};

export const getAll = async <TEntity>(
	entity: TApiEndPoints,
	query?: TQuery<TEntity>
) => {
	try {
		const response = (await client
			.service(entity)
			.find({ query })) as Promise<{
			limit: number;
			skip: number;
			total: number;
			data: TEntity[];
		}>;

		return response;
	} catch (err) {
		handleError(err);
		throw err;
	}
};

export const get = async <TEntity>(
	entity: TApiEndPoints,
	id: string,
	query?: TQuery<TEntity>
) => {
	try {
		const response = (await client
			.service(entity)
			.get(id, { query })) as Promise<TEntity>;

		return response;
	} catch (err) {
		handleError(err);
		throw err;
	}
};

export const create = <TEntityRead, TEntityWrite>(
	entity: TApiEndPoints,
	payload: Partial<TEntityWrite> | Partial<TEntityWrite>[]
) => {
	try {
		const response = client
			.service(entity)
			.create(payload) as Promise<TEntityRead>;

		return response;
	} catch (err) {
		handleError(err);
		throw err;
	}
};

export const update = async <TEntityRead, TEntityWrite>(
	entity: TApiEndPoints,
	id: string,
	payload: Partial<TEntityWrite>
) => {
	try {
		const response = (await client
			.service(entity)
			.patch(id, payload)) as Promise<TEntityRead>;

		return response;
	} catch (err) {
		handleError(err);
		throw err;
	}
};

export const remove = async <TEntity>(entity: TApiEndPoints, id: string) => {
	try {
		const response = (await client
			.service(entity)
			.remove(id)) as Promise<TEntity>;

		return response;
	} catch (err) {
		handleError(err);
		throw err;
	}
};

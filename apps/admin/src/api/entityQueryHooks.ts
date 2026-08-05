import {
	useQuery,
	useMutation,
	QueryOptions,
	useQueryClient,
	UseQueryOptions,
	QueryKey,
	UseMutationOptions,
	useQueries
} from 'react-query';
// @logic
import * as api from '@app/logic/api';

export const entityQueryKey = <TEntityRead>(
	entity: api.TApiEndPoints,
	id?: string,
	query?: api.TQuery<TEntityRead>
) => [entity, id, JSON.stringify(query)];

export const entitiesQueryKey = <TEntityRead>(
	entity: api.TApiEndPoints,
	query?: api.TQuery<TEntityRead>
) => [entity, JSON.stringify(query)];

export const entityGetAll =
	<TEntityRead>(entity: api.TApiEndPoints, query?: api.TQuery<TEntityRead>) =>
	async () => {
		return api.getAll<TEntityRead>(entity, query);
	};

export const entityGet =
	<TEntityRead>(
		entity: api.TApiEndPoints,
		id?: string,
		query?: api.TQuery<TEntityRead>
	) =>
	() => {
		if (id == null) {
			return Promise.reject(new Error('Invalid id'));
		}

		return api.get<TEntityRead>(entity, id, query);
	};

export const useGetEntity = <TEntityRead>(
	entity: api.TApiEndPoints,
	id?: string,
	query?: api.TQuery<TEntityRead>
) =>
	useQuery<TEntityRead>(
		entityQueryKey(entity, id, query),
		entityGet(entity, id, query),
		{
			enabled: Boolean(id)
		}
	);

export const useGetEntities = <TEntityRead>(
	entity: api.TApiEndPoints,
	query?: api.TQuery<TEntityRead>,
	options?: Omit<
		UseQueryOptions<
			| Promise<{
					limit: number;
					skip: number;
					total: number;
					data: TEntityRead[];
			  }>
			| {
					limit: number;
					skip: number;
					total: number;
					data: TEntityRead[];
			  },
			unknown,
			{
				limit: number;
				skip: number;
				total: number;
				data: TEntityRead[];
			},
			QueryKey
		>,
		'queryKey' | 'queryFn'
	>
) =>
	useQuery(
		entitiesQueryKey(entity, query),
		entityGetAll(entity, query),
		options
	).data;

export const useGetManyEntities = <TEntityRead>(
	entityQueries: {
		entity: api.TApiEndPoints;
		query?: api.TQuery<TEntityRead>;
		options?: Omit<
			UseQueryOptions<
				| Promise<{
						limit: number;
						skip: number;
						total: number;
						data: TEntityRead[];
				  }>
				| {
						limit: number;
						skip: number;
						total: number;
						data: TEntityRead[];
				  },
				unknown,
				{
					limit: number;
					skip: number;
					total: number;
					data: TEntityRead[];
				},
				QueryKey
			>,
			'queryKey' | 'queryFn'
		>;
	}[]
) =>
	useQueries(
		entityQueries.map((entityQuery, index) => ({
			queryKey: [entityQuery.entity, index],
			queryFn: entityGetAll(
				entityQuery.entity as api.TApiEndPoints,
				entityQuery.query
			),
			keepPreviousData: entityQuery.options?.keepPreviousData
		}))
	);

export const useUpdateEntity = <TEntityRead, TEntityWrite>(
	entity: api.TApiEndPoints,
	id?: string,
	options?: QueryOptions
) => {
	const queryClient = useQueryClient();

	const { mutate: handleUpdateEntity, ...rest } = useMutation(
		(data: TEntityWrite) => {
			if (!id) throw new Error(`Invalid id '${id}' in useUpdateEntity`);

			return api.update<TEntityRead, TEntityWrite>(entity, id, data);
		},
		{
			onSuccess: () => {
				queryClient.invalidateQueries(entity);
			},
			...options
		}
	);

	return { handleUpdateEntity, ...rest };
};

export const useDeleteEntity = <TEntityRead>(
	entity: api.TApiEndPoints,
	options?: QueryOptions
) => {
	const queryClient = useQueryClient();

	const { mutate: handleDeleteEntity, ...rest } = useMutation(
		(id: string) => api.remove<TEntityRead>(entity, id),
		{
			onSuccess: () => {
				queryClient.invalidateQueries(entity);
			},
			...options
		}
	);

	return { handleDeleteEntity, ...rest };
};

export const useCreateEntity = <TEntityRead, TEntityWrite>(
	entity: api.TApiEndPoints,
	options?:
		| Omit<
				UseMutationOptions<TEntityRead, unknown, TEntityWrite, unknown>,
				'mutationFn'
		  >
		| undefined
) => {
	const queryClient = useQueryClient();

	const { mutate: handleCreateEntity, ...rest } = useMutation(
		(data: TEntityWrite | TEntityWrite[]) =>
			api.create<TEntityRead, TEntityWrite>(entity, data),
		{
			onSuccess: (data) => {
				console.log('data', data);
				queryClient.invalidateQueries(entity);
			},
			onError: (error: unknown) => {
				console.log(`${entity} Error`, { error });
			},
			...options
		}
	);

	return { handleCreateEntity, ...rest };
};

import xor from './logic';

/* eslint-disable no-param-reassign */
export const mergeArrayUnique = (arr1: any[], arr2: any[]) =>
	arr1.concat(arr2.filter((item) => arr1.indexOf(item) === -1));

interface IEntity {
	id: string;
	[field: string]: any;
}

export const mergeEntityArrays = (
	baseArray: IEntity[],
	overrideArray: IEntity[]
) =>
	Object.values(
		[...baseArray, ...overrideArray].reduce((result, { id, ...rest }) => {
			result[id] = { ...(result[id] || {}), id, ...rest };

			return result;
		}, {} as IEntity)
	);

export const filterIncludes = <T>(
	array: T[],
	filter: T[] | T,
	isNot?: boolean
) =>
	array.filter(
		(item) =>
			!!xor(
				Number(isNot),
				Number(
					Array.isArray(filter)
						? filter.includes(item)
						: filter === item
				)
			)
	);

export const filterExcludes = <T>(array: T[], filter: T[] | T) =>
	filterIncludes(array, filter, true);

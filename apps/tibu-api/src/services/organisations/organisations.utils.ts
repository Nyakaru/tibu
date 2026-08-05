/* eslint-disable no-param-reassign */
import { HookContext } from '@feathersjs/feathers';

export const formatGeometry = async (context: HookContext) => {
	const { coordinates } = context.data;

	if (coordinates) {
		const point = { type: 'Point', coordinates };

		context.data.coordinates = point;
	}

	return context;
};

export const reformatGeometry = async (context: HookContext) => {
	if (Array.isArray(context.result.data)) {
		context.result.data = context.result.data.map((n: any) => {
			if (n.coordinates == null) {
				return n;
			}
			const { coordinates } = n.coordinates;

			return { ...n, coordinates };
		});
	} else if (context.result.coordinates != null) {
		const { coordinates } = context.result.coordinates;

		context.result = { ...context.result, coordinates };
	}

	return context;
};

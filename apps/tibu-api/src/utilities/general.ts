export const isVarDate = (value: unknown) =>
	(typeof value === 'object' &&
		Object.prototype.hasOwnProperty.call(value, 'toISOString')) ||
	(typeof value !== 'object' && !Number.isNaN(Date.parse(value as string)));

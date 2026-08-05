/* eslint-disable no-param-reassign */
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import dehydrate from 'feathers-sequelize/hooks/dehydrate';
import { HookContext } from '@feathersjs/feathers';

export const shouldSequelizeModel = (context: HookContext) => {
	if (context.params.useSequelizeModel) {
		return context;
	}

	// Convert data back to a plain object
	return dehydrate()(context);
};

export const nonEntities = [
	'auth/verify',
	'auth/verify-code',
	'auth/verify-email-token',
	'auth/unsubscribe',
	'auth/set-new-password',
	'auth/update-password',
	'auth/validate-email',
	'auth/request-new-password',
	'mailer/contact',
	'authentication',
	'uploads',
];

export const generateCode = (n: number): string => {
	const add = 1;
	let max = 12 - add;

	if (n > max) {
		return generateCode(max) + generateCode(n - max);
	}

	// eslint-disable-next-line prefer-exponentiation-operator
	max = Math.pow(10, n + add); // eslint-disable-line no-restricted-properties
	const min = max / 10;
	const number = Math.floor(Math.random() * (max - min + 1)) + min;

	return `${number}`.substring(add);
};

export const selectRandomValueInArray = <T>(array: T[]) =>
	array[Math.floor(Math.random() * array.length)];

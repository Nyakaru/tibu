/* eslint-disable no-console */
/* eslint-disable consistent-return */
/* eslint-disable no-param-reassign */
import R from 'ramda';
import Sequelize from 'sequelize';
import { Forbidden } from '@feathersjs/errors';
import { HookContext } from '@feathersjs/feathers';
import { ForbiddenError } from '@casl/ability';
import { rulesToQuery } from '@casl/ability/extra';
// @app
import { UserTypes } from 'shared-utils';
import logger from '#app/logger';
import { TActions, TAppAbility, TSubjects } from '#app/roles-management/config';
import { nonEntities } from '#app/services/app-utils';
// @local
import { allocateAbilitiesToRole } from '../roles-management';
import { IApplication } from '../declarations';

const TYPE_KEY = Symbol.for('type');

const { Op } = Sequelize;

/**
 * Tricky way to walk recursively over deeply nested object.
 * See https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse#Parameters
 */
// function symbolize(query: any) {
// 	return JSON.parse(JSON.stringify(query), function keyToSymbol(key, value) {
// 		if (key[0] === '$' && !key.includes('.')) {
// 			// @ts-ignore
// 			const symbol = Op[key.slice(1)];

// 			this[symbol] = value;

// 			return;
// 		}

// 		// eslint-disable-next-line consistent-return
// 		return value;
// 	});
// }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ruleToQuery(rule: Record<string, any>) {
	const { conditions, inverted } = rule;

	return inverted === true ? { [Op.not]: conditions } : conditions;
}

function toSequelizeQuery(
	ability: TAppAbility,
	subject: TSubjects,
	action: TActions,
) {
	const query = rulesToQuery(ability, action, subject, ruleToQuery);

	return query === null ? query : query;
}

const retriveUserAbility = async (context: HookContext) => {
	const { app } = context as unknown as { app: IApplication };
	const user = R.path<UserTypes.IUserRead>(['user'], context.params) || null;

	const ability = await allocateAbilitiesToRole(app)(user);

	return ability;
};

const throwUnlessCan = (
	ability: TAppAbility,
	actionToPerform: TActions,
	serviceName: TSubjects,
) => {
	try {
		if (ability != null) {
			ForbiddenError.from(ability).throwUnlessCan(
				actionToPerform,
				serviceName,
			);
		}
		// throw new GeneralError('Ability is not defined');
	} catch (err) {
		if (err instanceof Error) {
			throw new Forbidden(err.message);
		}

		throw err;
	}
};

export default function authorize(name: TSubjects | null = null) {
	return async (context: HookContext) => {
		const action = context.method as TActions;
		const service =
			name != null ? context.app.service(name) : context.service;
		const serviceName = name != null ? name : (context.path as TSubjects);

		try {
			const ability = await retriveUserAbility(context);

			// eslint-disable-next-line require-atomic-updates
			context.params.ability = ability;

			if (context.method === 'create') {
				// eslint-disable-next-line require-atomic-updates
				context.data[TYPE_KEY] = serviceName;
				throwUnlessCan(ability, 'create', serviceName);
			}

			const caslQuery = toSequelizeQuery(ability, serviceName, action);

			if (caslQuery != null) {
				/**
				 * Casl.JS generates its own $or query based on the user's ability.
				 * If the user generated query also contains an $or statement, we need to combine these queries
				 * by pairing them in an $and statement.
				 */
				const queryOr = R.path(['query', '$or'], context.params);
				const joinedOr = [];

				if (caslQuery != null && !R.isEmpty(caslQuery)) {
					joinedOr.push(caslQuery);
				}

				if (queryOr != null) {
					joinedOr.push({ $or: queryOr });
				}

				// eslint-disable-next-line @typescript-eslint/ban-ts-comment
				// @ts-ignore
				delete context.params.query.$or;

				const finalCombinedQuery = {
					...context.params.query,
					...context.params.$loadEager,
					$and: joinedOr,
				};

				/** end of $and-$or statement */

				if (context.id != null) {
					// eslint-disable-next-line @typescript-eslint/ban-ts-comment
					// @ts-ignore
					context.params.query.id = context.id;

					if (nonEntities.includes(serviceName)) {
						const canUser = ability.can(action, serviceName);

						if (canUser !== true) {
							logger.info({ serviceName, action });

							throw new Forbidden('Action is forbidden');
						}
					} else {
						const doesExist = await service.find({
							query: {
								...context.params.query,
								...context.params.$loadEager,
							},
						});

						if (doesExist.total > 0) {
							const result = await service.find({
								query: finalCombinedQuery,
							});

							if (result.total < 1) {
								logger.info({
									serviceName,
									action,
									query: context.params.query,
								});
								throw new Forbidden('Action is forbidden');
							}
						}
					}
				} else {
					context.params.query = finalCombinedQuery;
				}
			} else if (context.params.query) {
				// eslint-disable-next-line require-atomic-updates
				context.params.query.$limit = 0;
			}

			return context;
		} catch (err) {
			console.error(err);

			console.error(
				'ERR::',
				`On service name:${serviceName} || action: ${action} || id: ${context.id}`,
			);

			console.error('$loadEager', context.params.$loadEager);
			console.error('$query', context.params.query);
		}
	};
}

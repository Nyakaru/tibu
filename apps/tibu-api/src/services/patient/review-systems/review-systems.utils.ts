import { HookContext } from '@feathersjs/feathers';
import { ReviewSystemTypes } from 'shared-utils';
import { IApplication } from '#app/declarations';

/**
 * Filters out review systems that already exist for a given encounter ID.
 * @param context The hook context.
 */
export const filterUniqueReviewSystemsByEncounterId = async (
	context: HookContext,
) => {
	// Get the application and review systems data from the context.
	const { app } = context as unknown as { app?: IApplication };
	const { data } = context as {
		data?: ReviewSystemTypes.IReviewSystemsWrite[];
	};

	// If there is no review systems data or no encounter ID, return early.
	if (!data?.length || !data[0]?.encounterId) {
		return;
	}

	// Find existing review systems for the encounter ID.
	const existingReviewSystems = (await app
		?.service('patient-review-systems')
		.find({
			query: {
				encounterId: data[0].encounterId,
			},
			paginate: false,
		})) as ReviewSystemTypes.IReviewSystemsRead[];

	// Filter out review systems that already exist or symptom IDs that are not in the incoming data.
	const uniqueReviewSystems = data.filter(({ symptomId }) => {
		return !existingReviewSystems.some(
			({ symptomId: existingSymptomId }) => {
				return existingSymptomId === symptomId;
			},
		);
	});

	// Filter out review systems that already exist but are not in the incoming data.
	const reviewSystemsToRemove = existingReviewSystems.filter(
		({ symptomId }) => {
			return !data.some(({ symptomId: existingSymptomId }) => {
				return existingSymptomId === symptomId;
			});
		},
	);

	// Remove the review systems that are not in the incoming data.
	await Promise.all(
		reviewSystemsToRemove.map(({ id }) => {
			return app?.service('patient-review-systems').remove(id);
		}),
	);

	// Update the context data with the unique review systems.
	context.data = uniqueReviewSystems;
};

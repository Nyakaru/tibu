import { HookContext } from '@feathersjs/feathers';

export const handleUploadFile = (context: HookContext) => {
	if (!context.data.uri && context.params.file) {
		const { file } = context.params;

		context.result = {
			url: file.key,
		};
	}

	return context;
};

import { Params, ServiceMethods } from '@feathersjs/feathers';
import AWS from 'aws-sdk';
// @app
import logger from '#app/logger';
// @local
import { IApplication } from '../../declarations';

// eslint-disable-next-line @typescript-eslint/naming-convention
// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface IData {}

export class Uploads implements Partial<ServiceMethods<IData>> {
	app: IApplication;

	constructor(app: IApplication) {
		this.app = app;
	}

	// eslint-disable-next-line @typescript-eslint/no-unused-vars, class-methods-use-this
	async create(data: IData, params?: Params): Promise<IData> {
		return data;
	}

	async remove(id: string): Promise<IData> {
		const { accessKeyId, secretAccessKey, endpoint, bucket } =
			this.app.get('aws');

		const spacesEndpoint = new AWS.Endpoint(endpoint);

		const s3 = new AWS.S3({
			accessKeyId,
			secretAccessKey,
			endpoint: spacesEndpoint,
		});

		try {
			await s3
				.deleteObject({
					Bucket: bucket,
					Key: id,
				})
				.promise();
		} catch (err: unknown) {
			logger.error(err);
		}

		return id;
	}
}

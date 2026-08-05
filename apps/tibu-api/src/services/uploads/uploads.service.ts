// Initializes the `uploads` service on path `/uploads`
import { NextFunction } from 'express';
import { v4 as uuidV4 } from 'uuid';
import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';
import { Uploads } from './uploads.class';
import { IApplication } from '../../declarations';
import hooks from './uploads.hooks';

export default (app: IApplication) => {
	const { accessKeyId, secretAccessKey, endpoint, bucket } = app.get('aws');

	const spacesEndpoint = new AWS.Endpoint(endpoint);

	const s3 = new AWS.S3({
		accessKeyId,
		secretAccessKey,
		endpoint: spacesEndpoint,
	});

	const multipartMiddleware = multer({
		storage: multerS3({
			s3,
			bucket,
			acl: 'public-read',
			contentType: multerS3.AUTO_CONTENT_TYPE,
			key: (request, file, cb) => {
				const path =
					// eslint-disable-next-line turbo/no-undeclared-env-vars
					process.env.NODE_ENV === 'production'
						? 'production'
						: 'testing';

				cb(null, `${path}/${uuidV4()}-${file.originalname}`);
			},
		}),
	});

	// Initialize our service with any options it requires
	app.use(
		'/uploads',
		multipartMiddleware.single('uri'),
		(req: Request, res: Response, next: NextFunction) => {
			// eslint-disable-next-line @typescript-eslint/ban-ts-comment
			// @ts-ignore feathers is added to req object
			req.feathers.file = req.file;
			next();
		},
		new Uploads(app),
	);

	// Get our initialized service so that we can register hooks
	const service = app.service('uploads');

	service.hooks(hooks);
};

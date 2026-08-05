import jwt from 'jsonwebtoken';
import errors from '@feathersjs/errors';
import { Paginated } from '@feathersjs/feathers';
import bcrypt from 'bcryptjs';
import sgMail from '@sendgrid/mail';
// @app
import { UserTypes } from 'shared-utils';

// @local
import { IApplication } from '#app/declarations';
import { generateCode } from '../app-utils';

export default class AuthUtils {
	app: IApplication;

	constructor(app: IApplication) {
		this.app = app;
	}

	/**
	 * Send email to verify user email account
	 */
	sendVerificationEmail = async (data: {
		email: string;
		presetPassword: string;
	}) => {
		const users = (await this.app.service('users').find({
			query: { email: data.email },
		})) as Paginated<UserTypes.IUserRead>;

		if (users.total < 1) {
			return Promise.reject(
				new errors.BadRequest('Email does not exist'),
			);
		}

		return this.SendVerifyMail(users.data[0], data.presetPassword);
	};

	// eslint-disable-next-line class-methods-use-this
	verifyPassword = (currentPassword: string, storedPassword: string) =>
		new Promise((resolve, reject) => {
			bcrypt.compare(currentPassword, storedPassword, (error, result) => {
				if (error) {
					reject(error);
				} else if (result) {
					resolve(true);
				} else {
					reject(new Error('Wrong Password'));
				}
			});
		});

	RetrieveUserFromToken = async (token: string) => {
		try {
			const decoded = jwt.verify(
				token,
				this.app.get('authentication').secret,
			);
			const userId = (decoded as Record<string, any>)._doc.id;
			const user = await this.app.service('users').get(userId);

			return user;
		} catch (e) {
			throw new errors.Forbidden(new Error('Security token is invalid'));
		}
	};

	SendVerifyMail = async (user: UserTypes.IUserRead, password: string) => {
		const resetToken = jwt.sign(
			{
				_doc: { id: user.id },
			},
			this.app.get('authentication').secret,
			{
				expiresIn: '3h',
				audience: this.app.get('authentication').jwtOptions.audience,
				issuer: this.app.get('authentication').jwtOptions.issuer,
				algorithm: 'HS256',
				jwtid: `${user.id}`,
			},
		);

		const unsubToken = jwt.sign(
			{
				_doc: { id: user.id },
			},
			this.app.get('authentication').secret,
			{
				audience: this.app.get('authentication').jwtOptions.audience,
				issuer: this.app.get('authentication').jwtOptions.issuer,
				algorithm: 'HS256',
				jwtid: `${user.id}`,
			},
		);

		const verificationCode = generateCode(6);

		this.app.service('users').patch(user.id, { verificationCode });

		// const { noreply } = this.app.get('emails');
		const { name } = this.app.get('brand');
		const url = `${this.app.get('ui')}/verify-account/${resetToken}`;

		const unsubscribeUrl = `${this.app.get(
			'ui',
		)}/unsubscribe/${unsubToken}`;

		if (password != null) {
			// sgMail.setApiKey(this.app.get('sendgrid').key);

			const msg: sgMail.MailDataRequired = {
				to: user.email,
				from: {
					name,
					email: 'noreply',
				},
				subject: 'Account Verification',
				dynamicTemplateData: {
					name: `${user.firstName}`,
					verifyAccount: url,
					password,
					unsubscribe: unsubscribeUrl,
				},
				templateId: 'd-ce4b1d7245654d7a91dd6ae5cd130ee3',
			};

			sgMail.send(msg);
		} else {
			// sgMail.setApiKey(this.app.get('sendgrid').key);

			const msg: sgMail.MailDataRequired = {
				to: user.email,
				from: {
					name,
					email: 'noreply',
				},
				subject: 'Account Verification',
				dynamicTemplateData: {
					name: `${user.firstName}`,
					verifyAccount: url,
					unsubscribe: unsubscribeUrl,
				},
				templateId: 'd-63f56bcf04d445fb9f53a608d8424f0b',
			};

			sgMail.send(msg);
		}
	};

	SendPasswordResetMail = async (user: UserTypes.IUserRead) => {
		const resetToken = jwt.sign(
			{
				_doc: { _id: user.id, email: user.email },
			},
			this.app.get('authentication').secret,
			{
				expiresIn: '60m',
				audience: this.app.get('authentication').jwtOptions.audience,
				issuer: this.app.get('authentication').jwtOptions.issuer,
				algorithm: 'HS256',
				jwtid: `${user.id}`,
			},
		);

		const resetCode = generateCode(6);

		this.app.service('users').patch(user.id, { resetToken, resetCode });

		// const { noreply } = this.app.get('emails');
		// const { name } = this.app.get('brand');

		// const url = `${this.app.get('ui')}/password-reset/${resetToken}`;

		// if (url) {
		// 	sgMail.setApiKey(this.app.get('sendgrid').key);

		// 	const msg: sgMail.MailDataRequired = {
		// 		to: user.email,
		// 		from: {
		// 			name,
		// 			email: noreply,
		// 		},
		// 		subject: 'Recover your password',
		// 		replyTo: noreply,
		// 		dynamicTemplateData: {
		// 			name: `${user.firstName} ${user.lastName}`,
		// 			recoverPassword: url,
		// 			// callCenter: p1CallCentre,
		// 		},
		// 		templateId: 'd-66d229e9c4664ae7b37083614ea663d9',
		// 	};

		// 	sgMail.send(msg);
		// }
	};

	VerifyAccount = async (verifyToken: string) => {
		try {
			const user = await this.RetrieveUserFromToken(verifyToken);

			return this.app.service('users').patch(user.id, {
				verified: true,
			});
		} catch (e) {
			throw new errors.Forbidden(new Error('Security token is invalid'));
		}
	};

	VerifyAccountCode = async (code: string, user: UserTypes.IUserRead) => {
		if (code !== user.verificationCode) {
			throw new errors.Forbidden(new Error('Code is invalid'));
		}
		const getUser = this.app.service('users').patch(user.id, {
			verified: true,
			verificationCode: null,
		});

		return getUser;
	};

	ResetPassword = async (
		user: UserTypes.IUserRead,
		password: string,
		token: string,
	) => {
		try {
			jwt.verify(token, this.app.get('authentication').secret);

			return await this.app.service('users').patch(user.id, {
				verified: true,
				password,
			});
		} catch (e) {
			throw new errors.Forbidden(
				new Error(
					'Token has expired. You have to reset your password again.',
				),
			);
		}
	};

	UpdatePassword = async (
		user: UserTypes.IUserRead,
		newPassword: string,
		currentPassword: string,
	) => {
		try {
			await this.verifyPassword(currentPassword, user.password);

			return await this.app
				.service('users')
				.patch(user.id, { password: newPassword });
		} catch (e) {
			throw new errors.Forbidden(
				new Error('Current password was entered incorrectly.'),
			);
		}
	};
}

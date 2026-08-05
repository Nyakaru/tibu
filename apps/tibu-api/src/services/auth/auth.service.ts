// Initializes the `auth` service on path `/auth`
import { IApplication } from '#app/declarations';
import AuthActions from './actions';

export default (app: IApplication) => {
	// Custom payment service enAuthClassdpoints
	app.use('/auth/verify', new AuthActions.Verify(app));
	app.use('/auth/verify-email-token', new AuthActions.VerifyEmailToken(app));
	app.use('/auth/verify-code', new AuthActions.VerifyCode(app));
	app.use(
		'/auth/request-new-password',
		new AuthActions.RequestNewPassword(app),
	);
	app.use('/auth/set-new-password', new AuthActions.SetNewPassword(app));
	app.use('/auth/update-password', new AuthActions.UpdatePassword(app));
	app.use('/auth/validate-email', new AuthActions.ValidateEmail(app));
};

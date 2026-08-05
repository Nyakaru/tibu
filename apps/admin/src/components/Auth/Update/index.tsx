import React from 'react';
import { useRouter } from 'next/router';

import { toast } from 'react-toastify';
// @form
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
// @mui
import { useTheme } from '@mui/material/styles';
import {
	Grid,
	Paper,
	Typography,
	TextField,
	Hidden,
	useMediaQuery,
	Button
} from '@mui/material';
// @utilities
import { getJWTDoc } from '@app/utilities/jwt';
// @components
import NavLink from '@components/utility-components/NavLink';
import Footer from '@components/Layout/Footer';
// @local
import useStyles from './styles';

const validationSchema = Yup.object().shape({
	password: Yup.string().label('Password').required().min(8),
	confirmPassword: Yup.string()
		.required()
		.label('Confirm password')
		.test('passwords-match', 'Passwords must match', function (value) {
			return this.parent.password === value;
		})
});

interface IFormValues {
	password: string;
	confirmPassword: string;
}

const UpdatePassword = () => {
	const theme = useTheme();
	const classes = useStyles();
	const router = useRouter();

	const { token: resetToken } = router.query as { token: string };

	const {
		handleSubmit,
		formState: { errors },
		control
	} = useForm<IFormValues>({
		resolver: yupResolver(validationSchema)
	});

	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

	const submit = async ({ password }: IFormValues) => {
		const doc = getJWTDoc(resetToken);

		if (!doc || !doc.email) {
			toast.error(
				'Token was not found, please follow the forgot password link again.'
			);

			return;
		}
		const { email } = doc;

		// const { success } = await store.auth.resetPassword({
		// 	password,
		// 	email,
		// 	resetToken
		// });

		// if (success) {
		// 	toast.success('Password has been updated.');
		// 	router.push('/login');
		// } else {
		// 	// eslint-disable-next-line no-console
		// 	toast.error(
		// 		'Token was not found, please follow the forgot password link again.'
		// 	);
		// }
	};

	return (
		<Grid
			container
			spacing={0}
			direction="row"
			alignItems="center"
			justifyContent="center"
			className={classes.background}
		>
			<Hidden smDown>
				<Grid item xs={12} sm={6} md={6} className={classes.gridImg}>
					<div className={classes.overlay}>
						<div className={classes.centered}>
							<Typography
								gutterBottom
								className={classes.overlayHeading}
							>
								Kazi bila pressure
							</Typography>
							<Typography variant="h4" style={{ color: '#fff' }}>
								We take care of your hospital managment
							</Typography>
						</div>
					</div>
				</Grid>
			</Hidden>

			<Grid item xs={12} sm={6} md={6}>
				<Paper className={classes.paper}>
					<Grid
						container
						spacing={1}
						className={
							isMobile
								? classes.mbPaperContent
								: classes.paperContent
						}
					>
						<Grid xs={12} md={12} sm={12}>
							<Typography className={classes.welcome}>
								Update Password
							</Typography>
							<Typography className={classes.subHeader}>
								Log in to manage your solar journey
							</Typography>
						</Grid>
						<Grid xs={12} md={12} sm={12}>
							<form onSubmit={handleSubmit(submit)}>
								<Grid item xs={12}>
									<Controller
										render={(props) => (
											<TextField
												{...props.field}
												className={classes.formElement}
												fullWidth
												margin="dense"
												variant="outlined"
												type="password"
												label="New Password"
												disabled={false}
												error={Boolean(errors.password)}
												helperText={
													errors.password &&
													errors.password.message
												}
												InputLabelProps={{
													classes: {
														root: classes.inputLabel,
														focused: 'focused'
													}
												}}
												InputProps={{
													className: classes.input
												}}
											/>
										)}
										name="password"
										control={control}
									/>
								</Grid>

								<Controller
									render={(props) => (
										<TextField
											{...props.field}
											className={classes.formElement}
											fullWidth
											margin="dense"
											label="Confirm Password"
											variant="outlined"
											type="password"
											error={Boolean(
												errors.confirmPassword
											)}
											helperText={
												errors.confirmPassword &&
												errors.confirmPassword.message
											}
											InputLabelProps={{
												classes: {
													root: classes.inputLabel,
													focused: 'focused'
												}
											}}
											InputProps={{
												className: classes.input
											}}
										/>
									)}
									name="confirmPassword"
									control={control}
								/>

								<div style={{ marginTop: '10px' }}>
									<Button
										variant="contained"
										color="primary"
										type="submit"
									>
										Update Password
									</Button>
									<NavLink
										href="/login"
										className={classes.navLink}
									>
										<Typography className={classes.forgot}>
											Log in
										</Typography>
									</NavLink>
								</div>
							</form>
						</Grid>
						<Footer />
					</Grid>
				</Paper>
			</Grid>
		</Grid>
	);
};

export default UpdatePassword;

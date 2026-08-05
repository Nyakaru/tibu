/* eslint-disable no-constant-condition */
import React from 'react';
import { useRouter } from 'next/router';
// @mui
import {
	CircularProgress,
	Grid,
	TextField,
	Typography,
	Hidden,
	Stack,
	Button
} from '@mui/material';
// @form
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
// @components
import NavLink from '@components/utility-components/NavLink';
// @local
import useStyles from './styles';

interface IFormValues {
	email: string;
}

const validationSchema = Yup.object().shape({
	email: Yup.string().email().lowercase().required().label('Email address')
});

const VerifyTemplate = () => {
	const router = useRouter();
	const classes = useStyles({});
	const { token } = router.query as { token: string };

	const {
		handleSubmit,
		formState: { errors },
		control
	} = useForm<IFormValues>({
		resolver: yupResolver(validationSchema)
	});

	const sendNewRequest = async ({ email }: IFormValues) => {
		// const result = await store.auth.sendVerificationRequest(email);
		// if (result.success) {
		// 	router.push('/login');
		// }
	};

	// React.useEffect(() => {
	// 	const verifyUserAccount = async (newToken: string) => {
	// 		const result = await store.auth.verifyAccount(newToken[0]);

	// 		if (result.success) {
	// 			toast.success('Account has been verified.');
	// 			router.push('/login');
	// 		}
	// 	};

	// 	if (token != null) {
	// 		verifyUserAccount(token);
	// 	}
	// 	// eslint-disable-next-line react-hooks/exhaustive-deps
	// }, [token]);

	return (
		<Grid
			container
			direction="row"
			alignItems="center"
			justifyContent="center"
			className={classes.background}
		>
			<Hidden mdDown>
				<Grid item xs={12} sm={6} md={6} className={classes.gridImg}>
					<div className={classes.overlay}>
						<div className={classes.centered}>
							<Typography className={classes.overlayHeading}>
								Kazi bila pressure.
							</Typography>
							<Typography className={classes.overlaySubHeading}>
								{`Your very own Energy Advisor is here to guide you
								through the next steps on your solar journey`}
							</Typography>
						</div>
					</div>
				</Grid>
			</Hidden>

			<Grid
				item
				xs={12}
				sm={12}
				md={6}
				lg={6}
				container
				alignItems="center"
				justifyContent="center"
			>
				<Stack spacing={2} className={classes.paper}>
					{true ? (
						<div className={classes.centerProgress}>
							Verifying account
							<CircularProgress className={classes.progress} />
						</div>
					) : null}
					{true ? (
						<form onSubmit={handleSubmit(sendNewRequest)}>
							<Stack spacing={1} alignItems="center">
								<Controller
									render={(props) => (
										<TextField
											{...props.field}
											fullWidth
											margin="normal"
											variant="outlined"
											placeholder="Email"
											type="email"
											error={Boolean(errors.email)}
											helperText={
												errors.email &&
												errors.email.message
											}
										/>
									)}
									name="email"
									control={control}
								/>

								<Button
									type="submit"
									variant="contained"
									color="primary"
									fullWidth
								>
									Resend Verification
								</Button>
								<NavLink
									href="/login"
									className={classes.navLink}
								>
									<Typography className={classes.forgot}>
										Login
									</Typography>
								</NavLink>
							</Stack>
						</form>
					) : null}
				</Stack>
			</Grid>
		</Grid>
	);
};

export default VerifyTemplate;

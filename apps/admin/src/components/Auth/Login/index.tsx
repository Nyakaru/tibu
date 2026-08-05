import React from 'react';
import { useRouter } from 'next/router';
// @form
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
// @mui
import {
	Grid,
	Typography,
	Alert,
	TextField,
	Collapse,
	Hidden,
	Stack,
	InputAdornment,
	IconButton,
	Button as MUIButton
} from '@mui/material';
// @icons
import { Visibility, VisibilityOff } from '@mui/icons-material';
// @components
import NavLink from '@components/utility-components/NavLink';
import Footer from '@components/Layout/Footer';
// @logic
import { useStore } from '@app/logic/store';
// @local
import useStyles from './styles';

const validationSchema = Yup.object().shape({
	password: Yup.string().label('Password').required(),
	email: Yup.string().email().lowercase().required().label('Email address')
});

interface IFormValues {
	email: string;
	password: string;
}

const Login = () => {
	const classes = useStyles();
	const router = useRouter();

	const login = useStore((state) => state.login);

	const loading = false;
	const [showPass, setShowPass] = React.useState(false);
	const [error, setError] = React.useState<string | null>(null);

	const {
		register,
		handleSubmit,
		formState: { errors },
		control
	} = useForm<IFormValues>({
		resolver: yupResolver(validationSchema)
	});

	const performLogin = async ({ email, password }: IFormValues) => {
		setError(null);
		const result = await login({
			email,
			password
		});

		if (result?.success) {
			router.push('/users');
		} else {
			setError(result?.message);
		}
	};

	const handleClickShowPassword = () => {
		setShowPass((curr) => !curr);
	};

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
							<Typography
								gutterBottom
								className={classes.overlayHeading}
							>
								Hassle-free management.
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
					<Typography className={classes.welcome}>
						Welcome back!
					</Typography>
					<form onSubmit={handleSubmit(performLogin)}>
						<Stack spacing={1} alignItems="center">
							<TextField
								{...register('email')}
								label="Email"
								type="email"
								fullWidth
								variant="outlined"
								error={Boolean(errors.email)}
								helperText={
									errors.email && errors.email.message
								}
							/>

							<Controller
								render={(props) => (
									<TextField
										{...props.field}
										fullWidth
										margin="dense"
										variant="outlined"
										disabled={loading}
										label="Your Password"
										error={Boolean(errors.password)}
										helperText={
											errors.password &&
											errors.password.message
										}
										type={showPass ? 'text' : 'password'}
										InputProps={{
											endAdornment: (
												<InputAdornment position="end">
													<IconButton
														onClick={
															handleClickShowPassword
														}
														edge="end"
													>
														{showPass ? (
															<Visibility />
														) : (
															<VisibilityOff />
														)}
													</IconButton>
												</InputAdornment>
											)
										}}
									/>
								)}
								name="password"
								control={control}
							/>

							<MUIButton
								variant="contained"
								color="primary"
								type="submit"
								fullWidth
							>
								Login
							</MUIButton>

							<MUIButton
								LinkComponent={NavLink}
								href="/signup"
								variant="outlined"
								color="secondary"
								fullWidth
							>
								Sign up
							</MUIButton>

							<Collapse in={error != null} sx={{ width: '100%' }}>
								<Alert sx={{ width: '100%' }} severity="error">
									{error}
								</Alert>
							</Collapse>

							<NavLink
								href="/forgot-password"
								className={classes.navLink}
							>
								<Typography className={classes.forgot}>
									Forgot your password?
								</Typography>
							</NavLink>
						</Stack>
					</form>
					<Footer type="login" />
				</Stack>
			</Grid>
		</Grid>
	);
};

export default Login;

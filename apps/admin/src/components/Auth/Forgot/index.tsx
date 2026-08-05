import React from 'react';
// @mui
import { Grid, Typography, TextField, Stack, Button } from '@mui/material';
// @components
import NavLink from '@components/utility-components/NavLink';
import Footer from '@components/Layout/Footer';
// @local
import useStyles from './styles';

const ForgotPassword = () => {
	const classes = useStyles();
	const loading = false;
	const [email, setEmail] = React.useState('');

	// const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = e.target;

		setEmail(value);
	};

	const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
		e.preventDefault();
		// const result = await store.auth.recover(email);

		// if (result.success) {
		// 	toast.success('Email has been sent.');
		// 	track('Forgot Password', { email });
		// 	router.push('/login');
		// }
	};

	return (
		<Grid
			container
			direction="row"
			alignItems="center"
			justifyContent="center"
			className={classes.background}
		>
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
						Forgot your Password?
					</Typography>
					<Typography className={classes.subHeader}>
						Fill in below to receive a recovery email
					</Typography>
					<form onSubmit={handleSubmit}>
						<Stack spacing={1} alignItems="center">
							<TextField
								label="Email"
								type="email"
								name="email"
								fullWidth
								variant="outlined"
								disabled={loading}
								onChange={handleChange}
								value={email}
							/>

							<Button
								type="submit"
								variant="contained"
								color="primary"
								fullWidth
							>
								Send me instructions
							</Button>

							<NavLink href="/login" className={classes.navLink}>
								<Typography className={classes.forgot}>
									Login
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

export default ForgotPassword;

import React from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
// @form
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
// @mui
import {
	Grid,
	Typography,
	Button as LinkButton,
	Stack,
	Collapse,
	Alert,
	InputAdornment,
	IconButton,
	useMediaQuery,
	Theme
} from '@mui/material';
// @icons
import { Visibility, VisibilityOff } from '@mui/icons-material';
// @constants
import { brandingLogo, brandName } from '@app/constants/branding';
// @components
import Footer from '@components/Layout/Footer';
// @local
import {
	StyledImg,
	StyledInputController,
	StyledSpan,
	StyledPhoneInputController
} from './styles';

interface IProps {
	showContactId?: boolean;
}

interface IFormValues {
	firstName: string;
	lastName: string;
	contactNumber: string;
	password: string;
	confirmPassword: string;
	email: string;
	oobaContactId?: string;
}

const UserSignup = ({ showContactId = false }: IProps) => {
	const router = useRouter();

	const isMobile = useMediaQuery((theme: Theme) =>
		theme.breakpoints.down('lg')
	);

	const loading = false;
	const [showPass, setShowPass] = React.useState(false);

	const [error] = React.useState<string | null>(null);
	const { contactId } = router.query;

	const defaultValues = {
		firstName: '',
		lastName: '',
		contactNumber: '',
		email: '',
		password: '',
		confirmPassword: '',
		oobaContactId: contactId as string
	};

	const validationSchema = Yup.object().shape({
		firstName: Yup.string().required().label('First name'),
		lastName: Yup.string().required().label('Last name'),
		password: Yup.string().label('Password').required().min(8),
		confirmPassword: Yup.string()
			.label('Confirm password')
			.oneOf([Yup.ref('password')], 'Passwords do not match')
			.required(),
		contactNumber: Yup.string()
			.label('Contact number')
			.matches(/^\+[1-9]\d{5,14}$/, 'Contact number')
			.required(),
		email: Yup.string()
			.email()
			.lowercase()
			.required()
			.label('Email address'),
		oobaContactId: showContactId
			? Yup.string().required().label('Contact ID')
			: Yup.string().label('Contact ID')
	});

	const {
		handleSubmit,
		formState: { errors },
		control,
		reset,
		watch
	} = useForm<IFormValues>({
		resolver: yupResolver(validationSchema),
		defaultValues
	});

	const submit = async (data: IFormValues) => {
		console.log({ data });
	};

	const handleClickShowPassword = () => {
		setShowPass((curr) => !curr);
	};

	const phone = watch('contactNumber');

	console.log({ phone });

	return (
		<Grid container spacing={0}>
			{!isMobile ? (
				<Grid
					item
					xs={12}
					md={12}
					lg={3}
					sx={{
						display: 'flex',
						justifyContent: 'center',
						alignContent: 'center',
						alignItems: 'center',
						mt: { xl: 15, md: 3 },
						m: { xs: 2, lg: 0 }
					}}
				>
					<Stack
						sx={{
							top: 0,
							display: 'flex',
							position: 'sticky',
							marginTop: '-230px',
							direction: 'column'
						}}
					>
						<Stack pb="6px" alignItems="center">
							<Typography
								mt={2}
								align="left"
								variant="h5"
								gutterBottom
							>
								Want to chat to us
							</Typography>
							<LinkButton variant="contained">
								Call us (010) 510 4449
							</LinkButton>
						</Stack>
					</Stack>
				</Grid>
			) : null}

			<Grid
				item
				xs={12}
				md={12}
				lg={5}
				sx={{
					mt: { xl: 15, md: 3 },
					m: { xs: 2, lg: 0 }
				}}
			>
				<Stack
					direction="column"
					sx={{
						justifyContent: 'center',
						alignContent: 'center',
						position: 'relative',
						top: { lg: '50%' },
						left: { lg: '50%' },
						transform: {
							xl: 'translate(-60%, -75%)',
							lg: 'translate(-60%, -60%)'
						},
						marginRight: { lg: '100px' },
						mt: 5
					}}
				>
					<Stack
						direction="row"
						justifyContent="space-between"
						alignContent="center"
						alignItems="center"
						sx={{ mb: 3, mt: { lg: 5 } }}
					>
						<Typography variant="h2" gutterBottom align="left">
							We make health simple
						</Typography>
					</Stack>

					<Typography variant="body1" gutterBottom align="left">
						<Link
							href="http/test"
							passHref
							target="_blank"
							rel="noreferrer"
						>
							<a>
								<StyledSpan
									sx={{ textDecoration: 'underline' }}
								>
									{brandName}
								</StyledSpan>{' '}
							</a>
						</Link>
						some text
						<StyledSpan>
							{' of trusted, professional solar installers'}
						</StyledSpan>
					</Typography>
					<Typography variant="body1" gutterBottom align="left">
						Sign up to{' '}
						<Link
							href="http/test"
							passHref
							target="_blank"
							rel="noreferrer"
						>
							<a>
								<StyledSpan
									sx={{ textDecoration: 'underline' }}
								>
									{brandName}
								</StyledSpan>
								{'  '}
							</a>
						</Link>
						and get access to the following benefits:
					</Typography>
				</Stack>
			</Grid>
			{isMobile ? (
				<Grid
					item
					xs={12}
					md={12}
					lg={3}
					sx={{
						mt: { xl: 13, md: 3 }
					}}
				>
					<Stack
						direction="column"
						justifyContent="space-between"
						alignContent="center"
						alignItems="center"
					/>
				</Grid>
			) : null}

			<Grid
				item
				xs={12}
				md={12}
				lg={4}
				sx={{
					background: '#F5F5F5',
					height: { sm: 'auto', lg: '100vh' }
				}}
			>
				<Stack
					direction="column"
					sx={{
						justifyContent: 'center',
						alignContent: 'center',
						alignItems: 'center',
						position: 'relative',
						top: { lg: '50%' },
						left: { lg: '51%' },
						transform: { lg: 'translate(-50%, -50%)' },
						marginRight: { lg: '100px' },
						mt: 5
					}}
				>
					<Link href="/" passHref>
						<a>
							<StyledImg
								src={brandingLogo}
								alt={`${brandName}-logo-grey`}
							/>
						</a>
					</Link>
					<Typography variant="h5" gutterBottom align="center">
						Start your health journey today.{' '}
					</Typography>
					<Typography variant="body2" gutterBottom align="center">
						Sign up in a few easy steps
					</Typography>
					<StyledInputController
						name="firstName"
						label="First name"
						type="text"
						disabled={loading}
						control={control}
						error={errors.firstName}
						variant="outlined"
					/>
					<StyledInputController
						name="lastName"
						label="Last name"
						type="text"
						disabled={loading}
						control={control}
						error={errors.lastName}
						variant="outlined"
					/>

					<StyledInputController
						name="email"
						label="E-mail"
						type="email"
						disabled={loading}
						control={control}
						error={errors.email}
						variant="outlined"
					/>

					<StyledPhoneInputController
						margin="normal"
						name="contactNumber"
						label="Contact number"
						disabled={loading}
						control={control}
						error={errors.contactNumber}
						variant="outlined"
					/>

					<StyledInputController
						name="password"
						label="Password"
						disabled={loading}
						control={control}
						error={errors.password}
						variant="outlined"
						type={showPass ? 'text' : 'password'}
						InputProps={{
							endAdornment: (
								<InputAdornment position="end">
									<IconButton
										onClick={handleClickShowPassword}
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
					<StyledInputController
						name="confirmPassword"
						label="Confirm password"
						type="password"
						disabled={loading}
						control={control}
						error={errors.confirmPassword}
						variant="outlined"
						InputProps={{
							endAdornment: (
								<InputAdornment position="end">
									<IconButton
										onClick={handleClickShowPassword}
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
					<Stack spacing={1} direction="column" sx={{ mt: 2 }}>
						<Collapse in={error != null} sx={{ width: '100%' }}>
							<Alert sx={{ width: '100%' }} severity="error">
								{error}
							</Alert>
						</Collapse>
					</Stack>
					<Footer />
				</Stack>
			</Grid>
		</Grid>
	);
};

export default UserSignup;

import * as Yup from 'yup';
import { useCallback } from 'react';
import { useRouter } from 'next/router';
// @mui
import {
	Box,
	Button,
	Grid,
	Card,
	Stack,
	styled,
	Switch,
	FormControlLabel,
	Typography,
	FormHelperText
} from '@mui/material';
import { InputController as CustomInput } from 'shared-ui';
import { useForm } from 'react-hook-form';
import {
	NumberFormatter,
	GeneralConstants,
	PatientTypes,
	TimeFormatter
} from 'shared-utils';
import { yupResolver } from '@hookform/resolvers/yup';
import { uploadImageToCloudinary } from '@logic/services/cloudinary';
import swal from 'sweetalert';
import { useGetEntity, useUpdateEntity } from '@app/api/entityQueryHooks';
import { TGender, TStatus, STATUS } from 'shared-utils/src/types/patient';
import UploadAvatar from './uploadFile/upload';

type IdProps = string;
interface IFormUserValues extends PatientTypes.IPatientWrite {
	firstName: string;
	middleName: string;
	lastName: string;
	dob: string;
	gender: TGender;
	status: TStatus;
	email: string;
	photoURL: string;
	contactNumber: string;
	country: string | null;
	county: string;
	subCounty: string;
	residenceArea: string;
}
const classes = {
	inputStyle: 'input-style',
	cardStyle: 'card-style',
	typographyStyle: 'typography-style',
	formHelperStyle: 'form-helper-style',
	formControlStyle: 'form-control-style',
	BoxStyle: 'box-style'
};

const RootStyle = styled(Grid)(({ theme }) => ({
	padding: theme.spacing(3),
	[`& .${classes.inputStyle}`]: {
		marginBottom: 10
	},
	[`& .${classes.cardStyle}`]: {
		py: 10,
		px: 3,
		textAlign: 'center'
	},
	[`& .${classes.typographyStyle}`]: {
		mt: 2,
		mx: 'auto',
		display: 'block',
		textAlign: 'center',
		color: 'text.secondary'
	},
	[`& .${classes.formHelperStyle}`]: {
		px: 2,
		textAlign: 'center'
	},
	[`& .${classes.formControlStyle}`]: {
		mt: 5
	},
	[`& .${classes.BoxStyle}`]: {
		mt: 3,
		display: 'flex',
		justifyContent: 'flex-end'
	}
}));

// validation schema
const validationSchema = Yup.object().shape({
	contactNumber: Yup.string().label('Phone Number').required(),
	county: Yup.string().label('county').required(),
	subCounty: Yup.string().label('subCounty').required(),
	status: Yup.string().label('status').required()
});
const GetUserData = () => {
	const router = useRouter();
	const id = router.query.patientId;

	const singlePatient = useGetEntity<PatientTypes.IPatientRead>(
		'patient-registrations',
		`${id}`
	)?.data;

	return <>{singlePatient && <SingleUser singlePatient={singlePatient} />}</>;
};

export const SingleUser = ({
	singlePatient
}: {
	singlePatient: PatientTypes.IPatientRead;
}) => {
	const { handleUpdateEntity: updateUser } = useUpdateEntity<
		PatientTypes.IPatientRead,
		Partial<PatientTypes.IPatientWrite>
	>('patient-registrations', `${singlePatient?.id}`);
	const dob = TimeFormatter.fDate(singlePatient?.dob);

	const defaultValues = {
		id: '',
		firstName: singlePatient?.firstName,
		middleName: singlePatient?.middleName,
		lastName: singlePatient?.lastName,
		email: singlePatient?.email,
		photoURL: '',
		contactNumber: singlePatient?.contactNumber,
		country: 'Kenya',
		residenceArea: singlePatient?.residenceArea,
		county: singlePatient?.county,
		subCounty: singlePatient?.subCounty,
		dob,
		status: singlePatient?.status
	};

	const {
		handleSubmit,
		formState: { errors },
		control,
		reset,
		watch,
		setValue,
		getValues
	} = useForm<IFormUserValues>({
		resolver: yupResolver(validationSchema),
		defaultValues
	});

	const handleDrop = useCallback(
		async (acceptedFiles: any) => {
			try {
				const file = acceptedFiles[0];

				if (file) {
					const imageUrl = await uploadImageToCloudinary(file);

					setValue('photoURL', imageUrl);
				}
			} catch (error) {
				console.log(error);
				// Handle any error that occurs during the image upload
			}
		},
		[setValue]
	);

	const onSubmit = async (data: IFormUserValues) => {
		// handle logic for save
		updateUser(
			{
				contactNumber: data.contactNumber,
				residenceArea: data.residenceArea,
				county: data.county,
				subCounty: data.subCounty,
				status: data.status
				// need a way to handle photo upload save and update
				// photoURL: data.photoURL,
			},
			{
				onSuccess() {
					swal({
						title: 'Success!',
						text: 'Patient Updated successfully!',
						icon: 'success',
						buttons: ['Cancel', 'Ok']
					});
				},
				onError() {
					swal({
						title: 'Error!',
						text: 'Patient could not be Updated!',
						icon: 'error',
						buttons: ['Cancel', 'Ok']
					});
				}
			}
		);
	};

	const selectedCounty = watch('county');
	const subcounties =
		GeneralConstants.REGIONS.find((item) => item.name === selectedCounty)
			?.sub_counties || [];

	return (
		<>
			{singlePatient && (
				<RootStyle container spacing={3}>
					<Grid item xs={12} md={4}>
						<Card className={classes.cardStyle}>
							<UploadAvatar
								accept="image/*"
								file={getValues('photoURL')}
								maxSize={3145728}
								onDrop={handleDrop}
								error={!!errors.photoURL}
								caption={
									<Typography
										variant="caption"
										className={classes.typographyStyle}
									>
										Allowed *.jpeg, *.jpg, *.png, *.gif
										<br /> max size of{' '}
										{NumberFormatter.fData(3145728)}
									</Typography>
								}
							/>

							{errors.photoURL && (
								<FormHelperText
									error
									className={classes.formHelperStyle}
								>
									{errors.photoURL.message}
								</FormHelperText>
							)}

							<FormControlLabel
								control={<Switch color="primary" />}
								labelPlacement="start"
								label="Public Profile"
								className={classes.formControlStyle}
							/>
						</Card>
					</Grid>

					<Grid item xs={12} md={8}>
						<Card sx={{ p: 3 }}>
							<Stack spacing={{ xs: 2, md: 3 }}>
								<Stack
									direction={{ xs: 'column', md: 'row' }}
									spacing={2}
								>
									<CustomInput
										className={classes.inputStyle}
										label="First Name"
										name="firstName"
										control={control}
										placeholder="First Name"
										disabled
									/>
									<CustomInput
										className={classes.inputStyle}
										label="Middle Name"
										name="middleName"
										control={control}
										placeholder="Middle Name"
										disabled
									/>
								</Stack>
								<Stack
									direction={{ xs: 'column', md: 'row' }}
									spacing={2}
								>
									<CustomInput
										className={classes.inputStyle}
										label="Last Name"
										name="lastName"
										control={control}
										placeholder="Last Name"
										disabled
									/>
									<CustomInput
										className={classes.inputStyle}
										label="Email"
										name="email"
										control={control}
										placeholder="Email"
										disabled
									/>
								</Stack>

								<Stack
									direction={{ xs: 'column', md: 'row' }}
									spacing={2}
								>
									<CustomInput
										className={classes.inputStyle}
										label="Phone number"
										name="contactNumber"
										control={control}
										placeholder="Phone number"
									/>
									<CustomInput
										className={classes.inputStyle}
										label="Residence Area"
										name="residenceArea"
										control={control}
										placeholder="Residence Area"
									/>
								</Stack>

								<Stack
									direction={{ xs: 'column', md: 'row' }}
									spacing={2}
								>
									<CustomInput
										className={classes.inputStyle}
										label="Country"
										name="country"
										placeholder="Kenya"
										disabled
										control={control}
										defaultValue="Kenya"
										menuItems={GeneralConstants.COUNTRIES.map(
											(country) => ({
												label: country.label,
												value: country.label
											})
										)}
									/>
									<CustomInput
										className={classes.inputStyle}
										label="County"
										name="county"
										placeholder="County"
										value={selectedCounty}
										control={control}
										menuItems={GeneralConstants.REGIONS.map(
											(item) => ({
												label: item.name,
												value: item.name
											})
										)}
									/>
								</Stack>

								<Stack
									direction={{ xs: 'column', md: 'row' }}
									spacing={2}
								>
									<CustomInput
										className={classes.inputStyle}
										label="Sub County"
										name="subCounty"
										placeholder="Sub County"
										control={control}
										menuItems={subcounties.map(
											(subCounty) => ({
												label: subCounty,
												value: subCounty
											})
										)}
									/>
									<CustomInput
										className={classes.inputStyle}
										label="Date of Birth"
										name="dob"
										placeholder="Date of Birth"
										control={control}
										disabled
									/>
								</Stack>

								<CustomInput
									className={classes.inputStyle}
									label="status"
									name="status"
									control={control}
									placeholder="status"
									menuItems={STATUS.map((status) => ({
										label: status,
										value: status
									}))}
								/>
							</Stack>

							<Box className={classes.BoxStyle}>
								<Button
									variant="contained"
									type="submit"
									onClick={handleSubmit(onSubmit)}
								>
									Save Changes
								</Button>
							</Box>
						</Card>
					</Grid>
				</RootStyle>
			)}
		</>
	);
};

export default GetUserData;

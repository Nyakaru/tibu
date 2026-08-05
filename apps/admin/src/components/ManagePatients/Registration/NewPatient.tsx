import React, { useState } from 'react';
import swal from 'sweetalert';
import { toast } from 'react-toastify';
import {
	Box,
	Paper,
	Theme,
	Stack,
	Button,
	Tabs,
	Tab,
	Container
} from '@mui/material';
import * as Yup from 'yup';
import createStyles from '@mui/styles/createStyles';
import makeStyles from '@mui/styles/makeStyles';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { GeneralConstants, PatientTypes } from 'shared-utils';
import { HeaderBreadcrumbs } from 'shared-ui';
import { useCreateEntity } from '@app/api/entityQueryHooks';
import { useRouter } from 'next/router';
import { useStore } from '@logic/store';
import PaymentOption from './PaymentOption';
import NextKin from './NextKin';
import PhysicalAdrress from './PhysicalAdrress';
import PersonalDetails from './PersonaDetails';

interface IFormValues {
	firstName: string;
	middleName: string;
	lastName: string;
	email: string;
	gender: PatientTypes.TGender;
	dob: Date;
	status: PatientTypes.TStatus;
	contactNumber: string;
	county: string;
	subCounty: string;
	residenceArea: string;
	kinFirstName: string;
	kinRelationShip: string;
	kinLastName: string;
	kinContactNumber: string;
}

const personaDetailsSchema = Yup.object().shape({
	firstName: Yup.string().label('First Name').required(),
	middleName: Yup.string().label('Middle Name').required(),
	lastName: Yup.string().required().label('Last Name'),
	email: Yup.string().email().lowercase().required().label('Email address'),
	contactNumber: Yup.string().label('Contact number').required(),
	dob: Yup.date().label('Date of birth').required(),
	gender: Yup.string().label('Gender').required()
});

const physicalDetailsSchema = Yup.object().shape({
	county: Yup.string().label('County').required(),
	subCounty: Yup.string().label('Sub County').required(),
	residenceArea: Yup.string().required().label('Residence Area')
});

const kinDetailsSchema = Yup.object().shape({});

const validationSchema = {
	0: personaDetailsSchema,
	1: physicalDetailsSchema,
	2: kinDetailsSchema,
	3: personaDetailsSchema
};

const ItemIcon = ({ image }: { image: string }) => {
	return (
		// eslint-disable-next-line jsx-a11y/alt-text
		<img
			src={image}
			height="30px"
			width="30px"
			style={{ fill: '#fffff' }}
		/>
	);
};

const useStyles = makeStyles((theme: Theme) =>
	createStyles({
		formWrapper: {
			flex: 1,
			alignItems: 'center'
		},
		form: {
			textAlign: 'start',
			width: '95%',
			backgroundColor: '#fff',
			[theme.breakpoints.down('md')]: {
				// fontSize: 14
			}
		},
		formGrid: {
			display: 'grid',
			gridTemplateColumns: 'repeat(2, 1fr)',
			gridGap: '24px'
		},
		container: {
			height: 'calc(100vh - 180px)'
		},
		button: {
			width: 100
		},
		buttonWrapper: {
			width: '95%'
		},
		cancelButton: {
			backgroundColor: theme.palette.grey[500]
		},
		tabsFlexContainer: {
			display: 'flex',
			padding: 30,
			alignItems: 'start'
		}
	})
);

type IActiveSteps = 0 | 1 | 2 | 3;
const MultistepForm = () => {
	const [activeStep, setActiveStep] = useState<IActiveSteps>(0);
	const router = useRouter();
	const { organisationId, branchId } = useStore((state) => state);
	const { handleSubmit, control, watch, reset } = useForm<IFormValues>({
		resolver: yupResolver(validationSchema[activeStep])
	});

	const { handleCreateEntity: addPatient } = useCreateEntity(
		'patient-registrations'
	);
	const classes = useStyles();
	const getSteps = (stepIndex: number) => {
		switch (stepIndex) {
			case 0:
				return <PersonalDetails control={control} />;
			case 1:
				return <PhysicalAdrress control={control} watch={watch} />;
			case 2:
				return <NextKin control={control} />;
			case 3:
				return <PaymentOption control={control} />;
			default:
				return 'Hello';
		}
	};

	const handleNext = (values: IFormValues) => {
		if (activeStep < 3) setActiveStep((prev) => (prev + 1) as IActiveSteps);
		else
			addPatient(
				{ ...values, status: 'alive', organisationId, branchId },
				{
					onSuccess: () => {
						swal({
							title: 'Success!',
							text: 'Patient registered successfully!',
							icon: 'success',
							buttons: ['Add encounter', 'Add another patient']
						}).then(async (result) => {
							if (result) {
								reset();
								setActiveStep(0);
							} else {
								router.push('/patients');
							}
						});
					},

					onError: (error) => {
						if (error instanceof Error) {
							toast.error(error.message);
						}
					}
				}
			);
	};

	const handleBack = () => {
		if (activeStep > 0) setActiveStep((prev) => (prev - 1) as IActiveSteps);
	};

	// const onSubmit = (values: IFormValues) => {
	// 	console.log(values, 'valuesPP');
	// };

	const steps = [
		{
			label: 'Personal details',
			icon: GeneralConstants.Icons.UsereDetails
		},
		{
			label: 'Physical address',
			icon: GeneralConstants.Icons.Location
		},
		{ label: 'Next of kin', icon: GeneralConstants.Icons.NextOfKin },
		{ label: 'Payment Options', icon: GeneralConstants.Icons.Payment }
	];

	return (
		<Container maxWidth={false}>
			<HeaderBreadcrumbs heading="Register Patient" links={[]} />
			<Paper variant="outlined" className={classes.container}>
				<Stack className={classes.container} direction="row">
					<Tabs
						orientation="vertical"
						variant="scrollable"
						value="Personal details"
						// onChange={handleTabChange}
						sx={{
							width: 250,
							borderRight: 1,
							borderColor: 'divider'
						}}
						classes={{
							flexContainer: classes.tabsFlexContainer
						}}
					>
						{steps.map((n) => (
							<Tab
								icon={<ItemIcon image={n.icon} />}
								key={n.label}
								label={n.label}
							/>
						))}
					</Tabs>
					<Stack className={classes.formWrapper}>
						<Box
							component="form"
							className={classes.form}
							// onSubmit={}
						>
							{getSteps(activeStep)}
						</Box>
						<Stack
							spacing={2}
							justifyContent="start"
							direction="row"
							className={classes.buttonWrapper}
						>
							<Button
								variant="contained"
								className={classes.cancelButton}
								onClick={handleBack}
							>
								{activeStep === 0 ? 'Cancel' : 'Back'}
							</Button>
							<Button
								className={classes.button}
								variant="contained"
								onClick={handleSubmit(handleNext)}
								type="submit"
							>
								{activeStep < steps.length - 1
									? 'Next'
									: 'Save'}
							</Button>
						</Stack>
					</Stack>
				</Stack>
			</Paper>
		</Container>
	);
};

export default MultistepForm;

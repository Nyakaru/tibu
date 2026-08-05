import React from 'react';
import { Button, Grid, Stack, styled } from '@mui/material';
import swal from 'sweetalert';
import {
	InputController as CustomInput,
	DateInputController as CustomDatePicker
} from 'shared-ui';
import { GeneralConstants } from 'shared-utils';
import { useForm } from 'react-hook-form';
import { useCreateEntity } from '@app/api/entityQueryHooks';
import { useRouter } from 'next/router';
import { useStore } from '@logic/store';

interface IFormValues {}

const classes = {
	inputStyle: 'input-style'
};

const RootStyle = styled('div')(({ theme }) => ({
	[`& .${classes.inputStyle}`]: {
		marginBottom: 20
	}
}));

const Triage = () => {
	const {
		handleSubmit,
		control,
		reset,
		formState: { errors },
		trigger
	} = useForm<IFormValues>({});

	const router = useRouter();
	const { query } = router;
	const { organisationId, branchId } = useStore((state) => state);

	const { handleCreateEntity: createTriage } =
		useCreateEntity('patient-triage');

	const onSubmit = (data: IFormValues) => {
		createTriage(
			{
				...data,
				encounterId: query.encounterId,
				organisationId,
				branchId
			},
			{
				onSuccess() {
					swal({
						title: 'Success!',
						text: 'Triage added successfully!',
						icon: 'success',
						buttons: ['Cancel', 'Ok']
					});
				}
			}
		);
	};

	return (
		<RootStyle>
			<Stack spacing={4}>
				<Stack className="test-class">
					<Grid spacing={2} container>
						<Grid item xs={12} md={4}>
							<CustomInput
								className={classes.inputStyle}
								placeholder="Patient Status"
								label="Patient Status"
								name="patientStatus"
								control={control}
								menuItems={GeneralConstants.patientStatusOptions.map(
									(item) => ({
										label: item,
										value: item
									})
								)}
							/>
						</Grid>
						<Grid item xs={12} md={4}>
							<CustomInput
								className={classes.inputStyle}
								label="Temperature"
								name="temperature"
								placeholder="Temperature"
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={4}>
							<CustomInput
								className={classes.inputStyle}
								label="Heart Rate(BPM)"
								name="heartRate"
								placeholder="Heart Rate(BPM)"
								control={control}
							/>
						</Grid>
					</Grid>
					<Grid spacing={2} container>
						<Grid item xs={12} md={4}>
							<CustomInput
								className={classes.inputStyle}
								placeholder="Blood Pressure"
								label="Blood Pressure"
								name="bloodPressure"
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={4}>
							<CustomInput
								className={classes.inputStyle}
								label="Respiratory Rate (BPM)"
								name="respiratoryRate"
								placeholder="Respiratory Rate (BPM)"
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={4}>
							<CustomInput
								className={classes.inputStyle}
								label="Blood oxygenation (%)"
								name="bloodOxygenation"
								placeholder="Blood oxygenation (%)"
								control={control}
							/>
						</Grid>
					</Grid>
					<Grid spacing={2} container>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								label="Weight (kg)"
								name="weight"
								placeholder="Weight (kg)"
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								label="Height (cm)"
								name="height"
								placeholder="Height (cm)"
								control={control}
							/>
						</Grid>
					</Grid>
					<Grid spacing={2} container>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								label="MUAC (cm)"
								name="MUAC"
								placeholder="MUAC (cm)"
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={6}>
							<CustomDatePicker
								label="LMP"
								name="LMP"
								control={control}
								views={['year', 'month', 'day']}
							/>
						</Grid>
					</Grid>
					<Grid spacing={2} container>
						<Grid item xs={12}>
							<CustomInput
								className={classes.inputStyle}
								label="Comments"
								placeholder="Comments"
								name="comments"
								type="text"
								control={control}
								multiline
								rows={3}
							/>
						</Grid>
					</Grid>
					<Stack>
						<Button
							variant="contained"
							type="submit"
							onClick={handleSubmit(onSubmit)}
						>
							Save
						</Button>
					</Stack>
				</Stack>
			</Stack>
		</RootStyle>
	);
};

export default Triage;

import React from 'react';
import { Button, Grid, Stack, styled } from '@mui/material';
import swal from 'sweetalert';
import {
	InputController as CustomInput,
	DateInputController as CustomDatePicker
} from 'shared-ui';
import { useForm, useFieldArray } from 'react-hook-form';
import { useCreateEntity } from '@app/api/entityQueryHooks';
import { useRouter } from 'next/router';
import { MedicalHistoryTypes } from 'shared-utils';
import { useStore } from '@logic/store';

interface IFormValues {
	name: string;
	medicationDate: Date;
	reasonForMedication: string;
}

const classes = {
	inputStyle: 'input-style'
};

const RootStyle = styled('div')(({ theme }) => ({
	[`& .${classes.inputStyle}`]: {
		marginBottom: 20
	}
}));
// styling cancel button
const CancelButtonStyle = styled(Button)(({ theme }) => ({
	backgroundColor: theme.palette.grey[500],
	color: theme.palette.common.white,
	'&:hover': {
		backgroundColor: theme.palette.grey[700]
	}
}));

const AddMedicalHistory = () => {
	const {
		handleSubmit,
		control,
		reset,
		formState: { errors }
	} = useForm<IFormValues>({});
	const router = useRouter();
	const { query } = router;

	const { handleCreateEntity: createTriage } = useCreateEntity<
		MedicalHistoryTypes.IMedicalHistoryRead,
		MedicalHistoryTypes.IMedicalHistoryWrite
	>('medical-history');
	const { organisationId, branchId } = useStore((state) => state);

	const onSubmit = (data: IFormValues) => {
		createTriage(
			{
				...data,
				encounterId: String(query.encounterId),
				organisationId: Number(organisationId),
				branchId: Number(branchId)
			},
			{
				onSuccess() {
					swal({
						title: 'Success!',
						text: 'Record added successfully!',
						icon: 'success',
						buttons: ['Cancel', 'Ok']
					});
				}
			}
		);
	};

	const handleCancel = () => {
		reset(); // Reset the form
	};

	return (
		<RootStyle>
			<Stack spacing={4}>
				<Stack className="test-class">
					<Grid spacing={2} container>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								label="Medication"
								name="name"
								placeholder="Medication"
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={6}>
							<CustomDatePicker
								label="Medication Date"
								name="medicationDate"
								control={control}
								views={['year', 'month', 'day']}
							/>
						</Grid>
					</Grid>

					<Grid spacing={2} container>
						<Grid item xs={12}>
							<CustomInput
								className={classes.inputStyle}
								label="Reason For Medication"
								placeholder="Reason For Medication"
								name="reasonForMedication"
								type="text"
								control={control}
								multiline
								rows={3}
							/>
						</Grid>
					</Grid>
					<Stack
						spacing={2}
						direction="row"
						justifyContent="flex-end"
					>
						<CancelButtonStyle onClick={handleCancel}>
							Cancel
						</CancelButtonStyle>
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

export default AddMedicalHistory;

import React from 'react';
import { Button, Grid, Stack, styled } from '@mui/material';
import swal from 'sweetalert';
import { InputController as CustomInput } from 'shared-ui';
import { useForm } from 'react-hook-form';
import { useCreateEntity } from '@app/api/entityQueryHooks';
import { useRouter } from 'next/router';
import { ComplaintTypes } from 'shared-utils';
import { useStore } from '@logic/store';

interface IFormValues {
	location: string;
	duration: string;
	timing: string;
	associatedSymptoms: string[];
	painInfluences: string[];
	encounterId: number | string | null | undefined;
	organisationId: number;
}

const classes = {
	inputStyle: 'input-style'
};

const RootStyle = styled('div')(({ theme }) => ({
	[`& .${classes.inputStyle}`]: {
		marginBottom: 20
	}
}));
const TimeOfDay = [
	{
		name: 'Morning',
		value: 1
	},
	{
		name: 'Afternoon',
		value: 2
	},
	{
		name: 'Evening',
		value: 1
	}
];

const AddComplaints = () => {
	const { handleSubmit, control } = useForm<IFormValues>({});
	const { organisationId, branchId } = useStore((state) => state);

	const router = useRouter();
	const { query } = router;

	const { handleCreateEntity: createTriage } = useCreateEntity<
		ComplaintTypes.IComplaintsRead,
		ComplaintTypes.IComplaintsWrite
	>('complaints');

	const onSubmit = (data: IFormValues) => {
		createTriage(
			{
				...data,
				encounterId: Number(query.encounterId),
				organisationId: Number(organisationId),
				branchId: Number(branchId)
			},
			{
				onSuccess() {
					swal({
						title: 'Success!',
						text: 'Complaint added successfully!',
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
								label="Location of discomfort"
								name="location"
								placeholder="eg. Headache, Abdominal pain, etc."
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={4}>
							<CustomInput
								className={classes.inputStyle}
								label="Duration of discomfort"
								name="duration"
								placeholder="eg. 2 days, 1 week, etc."
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={4}>
							<CustomInput
								className={classes.inputStyle}
								label="Timing of day"
								name="timing"
								placeholder="timing of day"
								control={control}
								menuItems={TimeOfDay.map((time) => ({
									label: time.name,
									value: time.name
								}))}
							/>
						</Grid>
					</Grid>
					<Grid spacing={2} container>
						<Grid item xs={12}>
							<CustomInput
								className={classes.inputStyle}
								label="Aggravating/relieving factors"
								placeholder="Aggravating or relieving factors"
								name="painInfluences"
								type="text"
								control={control}
								multiline
								rows={3}
							/>
						</Grid>
					</Grid>
					<Grid spacing={2} container>
						<Grid item xs={12}>
							<CustomInput
								className={classes.inputStyle}
								label="Associated symptoms"
								placeholder="Associated symptoms"
								name="associatedSymptoms"
								type="text"
								control={control}
								multiline
								rows={3}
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

export default AddComplaints;

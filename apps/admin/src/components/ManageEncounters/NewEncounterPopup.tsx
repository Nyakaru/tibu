import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import {
	Stack,
	styled,
	Dialog as MuiDialog,
	DialogTitle,
	DialogContent,
	Button
} from '@mui/material';
import { useForm } from 'react-hook-form';
import swal from 'sweetalert';
import {
	EncounterTypes,
	PatientTypes,
	UserTypes,
	GeneralConstants
} from 'shared-utils';
import {
	InputController as CustomInput,
	DateInputController as CustomDatePicker
} from 'shared-ui';
import { useCreateEntity, useGetEntities } from '@app/api/entityQueryHooks';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useStore } from '@logic/store';

interface IFormValues {
	patientId: string;
	encounterType: EncounterTypes.TEncounterType;
	doctorId: string;
	encounterTime: Date;
}

const classes = {
	inputStyle: 'input-style',
	content: 'content'
};

const Dialog = styled(MuiDialog)(({ theme }) => ({
	[`& .${classes.inputStyle}`]: {
		width: '300px'
	},
	[`& .${classes.content}`]: {
		padding: '20px'
	}
}));

const validationSchema = Yup.object().shape({
	patientId: Yup.string().label('Name').required(),
	doctorId: Yup.string().label('Doctor').required(),
	encounterTime: Yup.string().required().label('Encounter Time'),
	encounterType: Yup.string().required().label('Encounter Type')
});

const NewEncounter = ({
	isOpen,
	onClose,
	patientId
}: {
	onClose: () => void;
	isOpen: boolean;
	patientId?: string;
}) => {
	const { organisationId, branchId } = useStore((state) => state);

	const patients = useGetEntities<PatientTypes.IPatientRead>(
		'patient-registrations'
	)?.data;

	const users = useGetEntities<UserTypes.IUserRead>('users', {
		$loadEager: ['permissions']
	})?.data;

	const filteredUsers = users?.filter((user) => {
		return user?.permissions?.some((permission) => {
			return permission.name === 'Is Doctor';
		});
	});

	const { handleCreateEntity: createEncounter } = useCreateEntity<
		EncounterTypes.IEncounterRead,
		EncounterTypes.IEncounterWrite
	>('encounter');

	const {
		handleSubmit,
		control,
		formState: { errors },
		reset
	} = useForm<IFormValues>({
		resolver: yupResolver(validationSchema)
	});

	const router = useRouter();

	useEffect(() => {
		if (patientId) {
			reset({ patientId });
		}
	}, [patientId]);

	const onSubmit = (data: IFormValues) => {
		createEncounter(
			{
				...data,
				organisationId: Number(organisationId),
				branchId: Number(branchId)
			},
			{
				onSuccess: (result) => {
					swal({
						title: 'Success!',
						text: 'Encounter added successfully!',
						icon: 'success',
						buttons: ['Cancel', 'View Encounter']
					}).then(async (success) => {
						if (success) {
							router.push(`/encounters/triage/${result?.id}`);
							onClose();
						}
					});
				}
			}
		);
	};

	return (
		<Dialog open={isOpen} onClose={onClose}>
			<DialogTitle>New Encounter</DialogTitle>
			<DialogContent>
				<Stack spacing={2} className={classes.content}>
					<CustomInput
						className={classes.inputStyle}
						placeholder="Encounter Type"
						label="Encounter Type"
						name="encounterType"
						control={control}
						menuItems={GeneralConstants.encounterOptions?.map(
							(item) => ({
								label: item,
								value: item
							})
						)}
					/>
					<CustomInput
						className={classes.inputStyle}
						placeholder="Patient Name"
						label="Patient Name"
						name="patientId"
						control={control}
						menuItems={patients?.map((item) => ({
							label: `${item.firstName} ${item.lastName}`,
							value: item.id
						}))}
					/>
					<CustomInput
						className={classes.inputStyle}
						placeholder="Doctor Name"
						label="Doctor Name"
						name="doctorId"
						control={control}
						menuItems={filteredUsers?.map((item) => ({
							label: `${item.firstName} ${item.lastName}`,
							value: item.id
						}))}
					/>
					<CustomDatePicker
						name="encounterTime"
						maxDate={new Date()}
						label="Encounter Date"
						control={control}
						views={['year', 'month', 'day']}
					/>
					<Stack
						spacing={2}
						justifyContent="flex-end"
						direction="row"
					>
						<Button onClick={onClose} variant="outlined">
							Cancel
						</Button>
						<Button
							variant="contained"
							type="submit"
							onClick={handleSubmit(onSubmit)}
						>
							Save
						</Button>
					</Stack>
				</Stack>
			</DialogContent>
		</Dialog>
	);
};

export default NewEncounter;

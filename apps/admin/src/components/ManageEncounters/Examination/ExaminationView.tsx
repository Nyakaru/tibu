import {
	styled,
	Typography,
	Grid,
	Checkbox,
	FormControlLabel,
	Stack
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import React from 'react';
import { useRouter } from 'next/router';
import {
	PatientExaminationsystemTypes,
	ExaminationSystemTypes
} from 'shared-utils';
import { useStore } from '@logic/store';

interface Props {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	titleText: any;
	setUserSelectedResults: (
		value: Partial<PatientExaminationsystemTypes.IPatientSystemsExaminationWrite>[]
	) => void;
	userSelectedResults: Partial<PatientExaminationsystemTypes.IPatientSystemsExaminationRead>[];
	categoryAvailableResults: ExaminationSystemTypes.ISystemsExaminationRead[];
}

const RootStyle = styled(Stack)(({ theme }) => ({
	paddingTop: theme.spacing(8)
}));

const ExaminationView = ({
	titleText,
	setUserSelectedResults,
	userSelectedResults,
	categoryAvailableResults
}: Props) => {
	const router = useRouter();
	const { encounterId } = router.query;
	const { organisationId, branchId } = useStore((state) => state);

	const normalResults = categoryAvailableResults?.filter(
		(result) => result.findingCategory === 'Normal'
	);
	const abnormalResults = categoryAvailableResults?.filter(
		(result) => result.findingCategory === 'Abnormal'
	);

	const handleCheckboxChange = (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		const changedSymptom = categoryAvailableResults?.find(
			(symptom) => symptom.id === Number(event.target.value)
		);

		// Todo: Fix this
		// if (changedSymptom) {
		// 	if (event.target.checked) {
		// 		setUserSelectedResults([
		// 			...userSelectedSymptoms,
		// 			{
		// 				symptomId: changedSymptom.id,
		// 				sytemReview: changedSymptom.symptom,
		// 				category: changedSymptom.category,
		// 				encounterId: Number(encounterId),
		// 				comments: '',
		// 				organisationId: Number(organisationId),
		// 				branchId: Number(branchId)
		// 			}
		// 		]);
		// 	} else {
		// 		setUserSelectedResults(
		// 			userSelectedSymptoms.filter(
		// 				(symptom) => symptom. !== changedSymptom.id
		// 			)
		// 		);
		// 	}
		// }
	};

	// const selectedSymptomsId = userSelectedSymptoms.map(
	// 	(review) => review.symptomId
	// );

	return (
		<RootStyle spacing={2}>
			<Typography variant="h6" color="info.main">
				{titleText}
			</Typography>
			<Stack>
				<Stack spacing={1} direction="row">
					<Typography variant="subtitle2" color="secondary.light">
						Normal Review
					</Typography>
					<CheckCircleIcon color="success" />
				</Stack>
				<Grid container spacing={2}>
					{normalResults?.map((symptomObject, index) => (
						<Grid item xs={5} key={index}>
							<FormControlLabel
								control={
									<Checkbox
										value={symptomObject.id}
										onChange={handleCheckboxChange}
										checked={false}
									/>
								}
								label={symptomObject.finding}
							/>
						</Grid>
					))}
				</Grid>
			</Stack>
			<Stack>
				<Stack spacing={1} direction="row">
					<Typography variant="subtitle2" color="secondary.light">
						Abnormal Review
					</Typography>
					<CancelIcon color="error" />
				</Stack>
				<Grid container spacing={2}>
					{abnormalResults?.map((symptomObject, index) => (
						<Grid item xs={5} key={index}>
							<FormControlLabel
								control={
									<Checkbox
										value={symptomObject.id}
										onChange={handleCheckboxChange}
										checked={false}
									/>
								}
								label={symptomObject.finding}
							/>
						</Grid>
					))}
				</Grid>
			</Stack>
		</RootStyle>
	);
};

export default ExaminationView;

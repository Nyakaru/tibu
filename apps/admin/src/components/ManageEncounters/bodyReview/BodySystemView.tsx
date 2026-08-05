import {
	styled,
	Typography,
	Grid,
	Checkbox,
	FormControlLabel,
	Stack
} from '@mui/material';
import React from 'react';
import { useRouter } from 'next/router';
import { ReviewSystemTypes, SymptomTypes } from 'shared-utils';
import { useStore } from '@logic/store';

interface Props {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	titleText: any;
	setUserSelectedSymptoms: (
		value: Partial<ReviewSystemTypes.IReviewSystemsWrite>[]
	) => void;
	userSelectedSymptoms: Partial<ReviewSystemTypes.IReviewSystemsWrite>[];
	associatedSymptoms: SymptomTypes.ISymptomsRead[];
}

const classes = {
	accordionDetails: 'accordion-details'
};

const RootStyle = styled(Stack)(({ theme }) => ({
	paddingTop: theme.spacing(8)
}));

const BodySytemView = ({
	titleText,
	setUserSelectedSymptoms,
	userSelectedSymptoms,
	associatedSymptoms
}: Props) => {
	const router = useRouter();
	const { encounterId } = router.query;
	const { organisationId, branchId } = useStore((state) => state);

	const handleCheckboxChange = (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		const changedSymptom = associatedSymptoms?.find(
			(symptom) => symptom.id === Number(event.target.value)
		);

		if (changedSymptom) {
			if (event.target.checked) {
				setUserSelectedSymptoms([
					...userSelectedSymptoms,
					{
						symptomId: changedSymptom.id,
						sytemReview: changedSymptom.symptom,
						category: changedSymptom.category,
						encounterId: Number(encounterId),
						comments: '',
						organisationId: Number(organisationId),
						branchId: Number(branchId)
					}
				]);
			} else {
				setUserSelectedSymptoms(
					userSelectedSymptoms.filter(
						(symptom) => symptom.symptomId !== changedSymptom.id
					)
				);
			}
		}
	};

	const selectedSymptomsId = userSelectedSymptoms.map(
		(review) => review.symptomId
	);

	return (
		<RootStyle spacing={2}>
			<Typography variant="h6" color="info.main">
				{titleText}
			</Typography>
			<Grid container spacing={2}>
				{associatedSymptoms?.map((symptomObject, index) => (
					<Grid item xs={5} key={index}>
						<FormControlLabel
							control={
								<Checkbox
									value={symptomObject.id}
									onChange={handleCheckboxChange}
									checked={selectedSymptomsId.includes(
										symptomObject.id
									)}
								/>
							}
							label={symptomObject.symptom}
						/>
					</Grid>
				))}
			</Grid>
		</RootStyle>
	);
};

export default BodySytemView;

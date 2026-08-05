import {
	styled,
	Box,
	Button,
	Paper,
	Stack,
	Tabs,
	Tab,
	Grid
} from '@mui/material';
import swal from 'sweetalert';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { EmbeddedIMageIcon, HeaderBreadcrumbs } from 'shared-ui';
import { useCreateEntity, useGetEntities } from '@app/api/entityQueryHooks';
import {
	GeneralConstants,
	ReviewSystemTypes,
	ExaminationSystemCategories,
	ExaminationSystemTypes,
	PatientExaminationsystemTypes
} from 'shared-utils';
import ExaminationView from './ExaminationView';

interface Props {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	control: any;
}

const classes = {
	paperWrapper: 'paper-wrapper',
	tabs: 'tabs',
	tabItem: 'tab-item',
	activeTabItem: 'active-tab-item',
	tabsFlexContainer: 'tabs-flex-container',
	cancelButton: 'cancel-button'
};

const RootStyle = styled(Box)(({ theme }) => ({
	paddingRight: 20,
	paddingLeft: 20,
	[`& .${classes.paperWrapper}`]: {
		height: 'calc(100vh - 180px)',
		padding: 20,
		border: 'none',
		borderRadius: 0
	},
	[`& .${classes.tabsFlexContainer}`]: {
		display: 'flex',
		alignItems: 'start'
	},
	[`& .${classes.cancelButton}`]: {
		backgroundColor: theme.palette.grey[500]
	},
	[`& .${classes.tabs}`]: {
		height: 'calc(100vh - 180px)',
		borderRight: `1px solid ${theme.palette.grey[300]}`,
		padding: 10,
		width: 300
	}
}));

const Examination = () => {
	const router = useRouter();
	const { encounterId } = router.query;

	const bodySystems =
		ExaminationSystemCategories.EXAMINATION_SYSTEMS_CATEGORIES;
	const bodySystemIcons =
		ExaminationSystemCategories.EXAMINATION_SYSTEMS_CATEGORIES_ICONS;
	const bodySytemIconsSize = GeneralConstants.BODY_SYSTEMS_ICONS_SIZE;
	const [selectedBodySystem, setSelectedBodySystem] = useState('General');
	const [userSelectedResults, setUserSelectedResults] = useState<
		Partial<PatientExaminationsystemTypes.IPatientSystemsExaminationRead>[]
	>([]);

	const recordedResults =
		useGetEntities<PatientExaminationsystemTypes.IPatientSystemsExaminationRead>(
			'patient-review-systems',
			{
				encounterId
			}
		)?.data;

	const categoryAvailableResults =
		useGetEntities<ExaminationSystemTypes.ISystemsExaminationRead>(
			'examination-systems',
			{
				category: selectedBodySystem
			}
		)?.data;

	const { handleCreateEntity: addSymptoms } = useCreateEntity<
		ReviewSystemTypes.IReviewSystemsRead,
		| Partial<PatientExaminationsystemTypes.IPatientSystemsExaminationRead>
		| Partial<PatientExaminationsystemTypes.IPatientSystemsExaminationRead>[]
	>('patient-review-systems');

	React.useEffect(() => {
		if (recordedResults) {
			setUserSelectedResults(recordedResults);
		}
	}, [recordedResults]);

	const handleBodySystemChange = (
		event: React.SyntheticEvent,
		newValue: string
	) => {
		if (event.target !== null) {
			setSelectedBodySystem(newValue);
		}
	};

	const handleSave = () => {
		addSymptoms(
			userSelectedResults,

			{
				onSuccess: (result) => {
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
		router.push(`/encounters/${encounterId}`);
	};

	return (
		<RootStyle>
			<HeaderBreadcrumbs
				heading=""
				links={[
					{
						name: 'Encounter',
						href: '/encounter'
					},
					{
						name: 'Body Review',
						href: ''
					}
				]}
			/>
			<Paper variant="outlined" className={classes.paperWrapper}>
				<Grid container>
					<Grid item xs={4}>
						<Tabs
							onChange={handleBodySystemChange}
							orientation="vertical"
							variant="scrollable"
							value={selectedBodySystem}
							classes={{
								flexContainer: classes.tabsFlexContainer
							}}
							className={classes.tabs}
							scrollButtons="auto"
						>
							{bodySystems.map((n) => (
								<Tab
									icon={
										<EmbeddedIMageIcon
											ySize={bodySytemIconsSize[n] || 20}
											image={bodySystemIcons[n]}
										/>
									}
									key={n}
									label={n}
									value={n}
								/>
							))}
						</Tabs>
					</Grid>
					<Grid item xs={8}>
						<Stack spacing={2}>
							<ExaminationView
								titleText={selectedBodySystem}
								userSelectedResults={userSelectedResults}
								setUserSelectedResults={setUserSelectedResults}
								categoryAvailableResults={
									categoryAvailableResults || []
								}
							/>
							<Stack
								spacing={2}
								justifyContent="start"
								direction="row"
							>
								<Button
									variant="contained"
									className={classes.cancelButton}
									onClick={handleCancel}
								>
									Cancel
								</Button>
								<Button
									variant="contained"
									onClick={handleSave}
									type="submit"
								>
									Save
								</Button>
							</Stack>
						</Stack>
					</Grid>
				</Grid>
			</Paper>
		</RootStyle>
	);
};

export default Examination;

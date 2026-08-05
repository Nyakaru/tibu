import { Divider, Paper, styled } from '@mui/material';
import React from 'react';
import { useRouter } from 'next/router';
import { HeaderBreadcrumbs } from 'shared-ui';
import AddMedicationHistory from './AddMedicalHistory';
import MedicalHistory from './MedicalHistory';

interface Props {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	control: any;
}

const classes = {
	paperWrapper: 'paper-wrapper',
	tabs: 'tabs',
	tabItem: 'tab-item',
	activeTabItem: 'active-tab-item'
};

const RootStyle = styled('div')(({ theme }) => ({
	paddingRight: 20,
	paddingLeft: 20,
	[`& .${classes.paperWrapper}`]: {
		height: 'calc(100vh - 180px)',
		padding: 20,
		border: 'none',
		borderRadius: 0
	},
	[`& .${classes.tabs}`]: {
		backgroundColor: '#fff',
		background: theme.palette.grey[200]
	},
	[`& .${classes.tabItem}`]: {
		border: 'none',
		padding: 10
	},
	[`& .${classes.activeTabItem}`]: {
		border: 'none',
		padding: 10,
		backgroundColor: theme.palette.common.white
	}
}));

type ITabsValue = 0 | 1;

const Triage = () => {
	const [selectedTab, setSelectedTab] = React.useState<ITabsValue>(0);
	const router = useRouter();
	const { encounterId } = router.query;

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
						name: 'Medication History',
						href: ''
					}
				]}
			/>
			<Paper className={classes.paperWrapper} variant="outlined">
				<Paper>
					<AddMedicationHistory />
				</Paper>
				<Paper style={{ marginTop: '20px' }}>
					<MedicalHistory encounterId={String(encounterId)} />
				</Paper>
			</Paper>
		</RootStyle>
	);
};

export default Triage;

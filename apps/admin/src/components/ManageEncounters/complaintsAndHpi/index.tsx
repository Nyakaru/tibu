import { Paper, styled, Tab, Tabs } from '@mui/material';
import React from 'react';
import { HeaderBreadcrumbs } from 'shared-ui';
import { useRouter } from 'next/router';
import AddComplaints from './AddComplaint';
import ComplaintsHistory from './ComplaintsHistory';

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

const ComplaintsAndHpi = () => {
	const [selectedTab, setSelectedTab] = React.useState<ITabsValue>(0);
	const router = useRouter();
	const { encounterId } = router.query;
	const renderComponents = {
		0: <AddComplaints />,
		1: <ComplaintsHistory encounterId={String(encounterId)} />
	};

	// eslint-disable-next-line @typescript-eslint/no-shadow
	const handleSelectTab = (selectedTab: ITabsValue) => {
		setSelectedTab(selectedTab);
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
						name: 'Complaints',
						href: ''
					}
				]}
			/>
			<Tabs className={classes.tabs} aria-label="triage tabs">
				<Tab
					className={
						selectedTab === 0
							? classes.activeTabItem
							: classes.tabItem
					}
					label="Add Readings"
					onClick={() => handleSelectTab(0)}
				/>
				<Tab
					className={
						selectedTab === 1
							? classes.activeTabItem
							: classes.tabItem
					}
					label="Complaint History"
					onClick={() => handleSelectTab(1)}
				/>
			</Tabs>
			<Paper className={classes.paperWrapper} variant="outlined">
				{renderComponents[selectedTab]}
			</Paper>
		</RootStyle>
	);
};

export default ComplaintsAndHpi;

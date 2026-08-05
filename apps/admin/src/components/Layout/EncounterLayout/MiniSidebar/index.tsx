import * as React from 'react';
import { useRouter } from 'next/router';
// @mui
import { Typography } from '@mui/material';
// @local
import SuperMenu from './SuperMenu';
import useStyles from './styles';

interface IProps {
	handleDrawerToggle: () => void;
}

const Sidebar = ({ handleDrawerToggle }: IProps) => {
	const router = useRouter();
	const classes = useStyles();

	const { pathname } = router;

	const listItems = (
		<SuperMenu
			handleDrawerToggle={handleDrawerToggle}
			pathname={pathname}
		/>
	);

	return (
		<div className={classes.listItemsAccount}>
			<Typography
				className={classes.sidebarHeader}
				color="text.secondary"
				variant="h6"
			>
				Encounter
			</Typography>

			{listItems}
		</div>
	);
};

export default Sidebar;

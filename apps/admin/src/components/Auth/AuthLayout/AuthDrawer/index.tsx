import React from 'react';
import {
	Grid,
	IconButton,
	List,
	Drawer,
	ListItem,
	ListItemText,
	Typography
} from '@mui/material';
// @icons
import { Close as CloseIcon, ChevronRight } from '@mui/icons-material';
// @local
import AuthItem from './AuthItem';
import useStyles from './styles';

interface IProps {
	handleDrawerClose: () => void;
	open: boolean;
}

const AuthDrawer = ({ handleDrawerClose, open }: IProps) => {
	const classes = useStyles();

	const navList = [
		{
			id: 0,
			label: 'Home',
			link: '/',
			inApp: false
		},
		{
			id: 1,
			label: 'How it works',
			link: '/how-it-works',
			inApp: false
		},
		{
			id: 2,
			label: 'About us',
			link: '/company',
			inApp: false
		},
		{
			id: 5,
			label: 'Login',
			link: '/login',
			inApp: true
		},
		{
			id: 6,
			label: 'Contact',
			link: '/contact',
			inApp: false
		}
		// {
		// 	id: 6,
		// 	label: 'Sign up',
		// 	link: '/e7e4bb7f-a6d1-4d48-aaa4-623150ff4832',
		// 	inApp: true,
		// },
	];

	return (
		<Drawer
			variant="persistent"
			anchor="right"
			open={open}
			classes={{
				paper: classes.drawerPaper
			}}
		>
			<Grid container>
				<Grid md={12} xs={12} item container justifyContent="flex-end">
					<div className={classes.closeContainer}>
						<IconButton
							color="inherit"
							onClick={handleDrawerClose}
							size="large"
						>
							<CloseIcon className={classes.closeIcon} />
						</IconButton>
					</div>
				</Grid>
				<Grid md={12} xs={12} item className={classes.drawerItems}>
					<List>
						{navList.map((n) => (
							<AuthItem
								key={n.id}
								{...n}
								handleDrawerClose={handleDrawerClose}
							/>
						))}
						<ListItem>
							<ListItemText
								primary={
									<Typography
										variant="h3"
										className={classes.drawerItemsText}
									>
										<ChevronRight />
										{` `}
										Logout
									</Typography>
								}
							/>
						</ListItem>
					</List>
				</Grid>
			</Grid>
		</Drawer>
	);
};

export default AuthDrawer;

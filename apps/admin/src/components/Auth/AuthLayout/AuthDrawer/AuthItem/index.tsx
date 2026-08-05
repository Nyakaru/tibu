import React from 'react';
import { useRouter } from 'next/router';
import { Typography, ListItem, ListItemText } from '@mui/material';
// @icons
import { ChevronRight } from '@mui/icons-material';
// @components
import NavLink from '@components/utility-components/NavLink';
// @local
import useStyles from './styles';

interface IProps {
	link: string;
	handleDrawerClose: () => void;
	label: string;
	inApp: boolean;
}

const AuthItem = ({ inApp, label, link, handleDrawerClose }: IProps) => {
	const classes = useStyles();
	const { pathname } = useRouter();

	const match = pathname === link;

	return inApp ? (
		<NavLink href={link}>
			<ListItem onClick={handleDrawerClose} button disabled={match}>
				<ListItemText
					primary={
						<Typography
							variant="h3"
							className={classes.drawerItemsText}
						>
							<ChevronRight /> {label}
						</Typography>
					}
				/>
			</ListItem>
		</NavLink>
	) : (
		<ListItem
			onClick={handleDrawerClose}
			button
			component="a"
			href={`${process.env.NEXT_PUBLIC_LANDING_URL}${link}`}
		>
			<ListItemText
				primary={
					<Typography
						variant="h3"
						className={classes.drawerItemsText}
					>
						<ChevronRight /> {label}
					</Typography>
				}
			/>
		</ListItem>
	);
};

export default AuthItem;

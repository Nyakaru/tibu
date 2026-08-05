import React, { useState } from 'react';
import { useRouter } from 'next/router';
// @mui
import { List, ListItem, ListItemText, Collapse, Divider } from '@mui/material';
// @icons
import { ChevronRight as ForwardIcon } from '@mui/icons-material';
// @logic
// @local
import useStyles from './styles';

interface IProps {
	handleDrawerToggle: () => void;
	pathname: string;
}

const ProfileListItems = ({ handleDrawerToggle, pathname }: IProps) => {
	const classes = useStyles();
	const router = useRouter();
	const [open, setOpen] = useState(false);

	const logout = async () => {
		console.log('logout');
	};

	const toggleDropDown = () => {
		setOpen(!open);
	};

	React.useEffect(() => {
		if (pathname.includes('profile')) {
			setOpen(true);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [pathname]);

	const navigate = (path: string) => {
		router.push(path);
		handleDrawerToggle();
	};

	return (
		<div>
			<Divider style={{ borderColor: 'rgba(255,255,255,0.4)' }} />
			<ListItem button onClick={toggleDropDown}>
				<ListItemText className={classes.menuText} primary="Account" />
				<ForwardIcon
					className={open ? classes.chevronRotate : classes.chevron}
				/>
			</ListItem>
			<Collapse in={open} timeout="auto" unmountOnExit>
				<List dense component="div" disablePadding>
					<ListItem
						onClick={() => navigate('/admin/profile')}
						className={classes.menuText}
						button
						selected={pathname.includes('admin/profile')}
						classes={{ selected: classes.selected }}
					>
						<ListItemText inset primary="Profile" />
					</ListItem>

					<ListItem
						button
						className={classes.menuText}
						onClick={logout}
					>
						<ListItemText
							inset
							primary="Logout"
							className={classes.listText}
						/>
					</ListItem>
				</List>
			</Collapse>
		</div>
	);
};

export default ProfileListItems;

import React from 'react';
import { useRouter } from 'next/router';
// @mui
import {
	List,
	ListItemText,
	ListSubheader,
	Divider,
	ListItemIcon,
	ListItemButton,
	IconButton
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// @local
import { useStore } from '@logic/store';
import { GeneralConstants } from 'shared-utils';
import useStyles from './styles';

interface IProps {
	pathname: string;
	handleDrawerToggle?: () => void;
}

const SuperMenu = ({ pathname, handleDrawerToggle }: IProps) => {
	const classes = useStyles();
	const router = useRouter();
	const { sidebarCollapsed, setSidebarCollapsed } = useStore(
		(state) => state
	);

	const [openItems, setOpenItems] = React.useState<string[]>([]);

	const handleOpenMenuItems = (menuItem: string) => () => {
		const current = openItems.find((n) => n === menuItem);

		if (current) {
			setOpenItems(openItems.filter((n) => n !== menuItem));
		} else {
			setOpenItems([menuItem]);
		}
	};

	React.useEffect(() => {
		handleOpenMenuItems('components')();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [pathname]);

	const ItemIcon = ({ image }: { image: string }) => {
		return (
			// eslint-disable-next-line jsx-a11y/alt-text
			<img
				src={image}
				height="30px"
				width="30px"
				style={{ fill: '#fffff' }}
			/>
		);
	};

	const handleClick = (link: string) => {
		router.push(link);
		if (link === '/encounters') {
			setSidebarCollapsed(true);
		} else {
			setSidebarCollapsed(false);
		}
	};

	const toggleSidebar = () => {
		setSidebarCollapsed(!sidebarCollapsed);
	};

	return (
		<div>
			<div className="flex items-center justify-end p-2">
				<IconButton
					onClick={toggleSidebar}
					className="transition-transform duration-300 ease-in-out"
					style={{
						transform: sidebarCollapsed
							? 'rotate(180deg)'
							: 'rotate(0deg)'
					}}
				>
					<ArrowBackIcon className="w-6 h-6" />
				</IconButton>
			</div>

			<List dense>
				{!sidebarCollapsed && (
					<Divider classes={{ root: classes.divider }}>
						<ListSubheader className={classes.subheader}>
							Manage
						</ListSubheader>
					</Divider>
				)}
				<>
					<ListItemButton
						classes={{ selected: classes.selected }}
						className={classes.menuText}
						onClick={() => handleClick('/organisations')}
					>
						<ListItemIcon>
							<ItemIcon
								image={GeneralConstants.Icons.Organisation}
							/>
						</ListItemIcon>
						{!sidebarCollapsed && (
							<ListItemText primary="Organisations" />
						)}
					</ListItemButton>
					<ListItemButton
						onClick={() => handleClick('/branches')}
						classes={{ selected: classes.selected }}
						className={classes.menuText}
					>
						<ListItemIcon>
							<ItemIcon image={GeneralConstants.Icons.Branche} />
						</ListItemIcon>
						{!sidebarCollapsed && (
							<ListItemText primary="Branches" />
						)}
					</ListItemButton>
					<ListItemButton
						onClick={() => handleClick('/users')}
						classes={{ selected: classes.selected }}
						className={classes.menuText}
					>
						<ListItemIcon>
							<ItemIcon image={GeneralConstants.Icons.Users} />
						</ListItemIcon>
						{!sidebarCollapsed && <ListItemText primary="Users" />}
					</ListItemButton>
					<ListItemButton
						onClick={() => handleClick('/patients')}
						classes={{ selected: classes.selected }}
						className={classes.menuText}
					>
						<ListItemIcon>
							<ItemIcon image={GeneralConstants.Icons.Patient} />
						</ListItemIcon>
						{!sidebarCollapsed && (
							<ListItemText primary="Patients" />
						)}
					</ListItemButton>
					<ListItemButton
						onClick={() => handleClick('/encounters')}
						classes={{ selected: classes.selected }}
						className={classes.menuText}
					>
						<ListItemIcon>
							<ItemIcon
								image={GeneralConstants.Icons.Encounter}
							/>
						</ListItemIcon>
						{!sidebarCollapsed && (
							<ListItemText primary="Encounters" />
						)}
					</ListItemButton>
				</>
			</List>
		</div>
	);
};

export default SuperMenu;

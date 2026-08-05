import * as React from 'react';
import { useRouter } from 'next/router';
import Link from '@components/utility-components/NavLink';
// @mui
import { List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
// @local
import { GeneralConstants } from 'shared-utils';
import useStyles from './styles';

const { Icons } = GeneralConstants;

interface IProps {
	pathname: string;
	handleDrawerToggle?: () => void;
}

const SuperMenu = ({ pathname, handleDrawerToggle }: IProps) => {
	const classes = useStyles();
	const router = useRouter();
	const { encounterId } = router.query;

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
			<img
				src={image}
				height="30px"
				width="30px"
				style={{ fill: '#fffff', marginRight: '10px' }}
				alt=""
			/>
		);
	};

	return (
		<div style={{ marginTop: '0px' }}>
			<List dense>
				<>
					<ListItem
						component={Link}
						href={`/encounters/triage/${encounterId}`}
						classes={{ selected: classes.selected }}
						className={classes.menuText}
					>
						<ItemIcon image={Icons.Overview} />
						<ListItemText primary="Overview" />
					</ListItem>
					<ListItem
						component={Link}
						href={`/encounters/triage/${encounterId}`}
						classes={{ selected: classes.selected }}
						className={classes.menuText}
					>
						<ItemIcon image={Icons.Triage} />
						<ListItemText primary="Triage" />
					</ListItem>
					<ListItem
						component={Link}
						href={`/encounters/complaints/${encounterId}`}
						classes={{ selected: classes.selected }}
						className={classes.menuText}
					>
						<ItemIcon image={Icons.Complaints} />
						<ListItemText primary="Complaints" />
					</ListItem>
					<ListItem
						component={Link}
						href={`/encounters/body-review/${encounterId}`}
						classes={{ selected: classes.selected }}
						className={classes.menuText}
					>
						<ItemIcon image={Icons.BodyReview} />
						<ListItemText primary="Body Review" />
					</ListItem>
					<ListItem
						component={Link}
						href={`/encounters/medical-history/${encounterId}`}
						classes={{ selected: classes.selected }}
						className={classes.menuText}
					>
						<ItemIcon image={Icons.History} />
						<ListItemText primary="Medical History" />
					</ListItem>
					<ListItem
						component={Link}
						href={`/encounters/examination/${encounterId}`}
						classes={{ selected: classes.selected }}
						className={classes.menuText}
					>
						<ItemIcon image={Icons.Examination} />
						<ListItemText primary="Examination" />
					</ListItem>
					<ListItem
						component={Link}
						href={`/encounters/medication/${encounterId}`}
						classes={{ selected: classes.selected }}
						className={classes.menuText}
					>
						<ItemIcon image={Icons.CarePlan} />
						<ListItemText primary="Care Plan" />
					</ListItem>
					<ListItem
						component={Link}
						href={`/encounters/medication/${encounterId}`}
						classes={{ selected: classes.selected }}
						className={classes.menuText}
					>
						<ItemIcon image={Icons.Billing} />
						<ListItemText primary="Billing" />
					</ListItem>
				</>
			</List>
		</div>
	);
};

export default SuperMenu;

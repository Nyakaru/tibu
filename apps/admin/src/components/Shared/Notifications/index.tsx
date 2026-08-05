import React from 'react';
// @mui
import {
	Badge,
	Grid,
	Drawer,
	Typography,
	IconButton,
	Alert,
	Tooltip
} from '@mui/material';
// @icons
import { Close, Notifications as NotificationsIcon } from '@mui/icons-material';
// @local
import Notification from './Notification';
import useStyles from './styles';

interface IProps {
	type: any;
}

const Notifications = ({ type }: IProps) => {
	const classes = useStyles();
	const notifications: any[] = [''];
	const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

	const handleClick = (event: React.SyntheticEvent) => {
		setAnchorEl(event.currentTarget as HTMLElement);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	const open = Boolean(anchorEl);

	const unread = notifications.filter((n) => n.read === false);

	return (
		<div>
			<Grid item md={12} xs={12} className={classes.container}>
				<Tooltip
					arrow
					disableInteractive
					title={
						unread.length < 1
							? 'You have no new notifications'
							: 'Click to view notifications'
					}
				>
					<IconButton
						aria-label="notifications"
						onClick={handleClick}
						color="default"
					>
						<Badge
							max={99}
							badgeContent={unread.length || 0}
							color="error"
							invisible={unread.length < 1}
						>
							<NotificationsIcon color="primary" />
						</Badge>
					</IconButton>
				</Tooltip>
				<Drawer
					anchor="right"
					open={open}
					onClose={handleClose}
					classes={{
						paper: classes.drawerPaper
					}}
				>
					<Grid container className={classes.notificationsContainer}>
						<Grid
							item
							md={12}
							xs={12}
							className={classes.titleContainer}
						>
							<Typography variant="h5" className={classes.title}>
								Notifications
							</Typography>
							<IconButton onClick={handleClose} size="large">
								<Close className={classes.close} />
							</IconButton>
						</Grid>
						<Grid
							item
							md={12}
							xs={12}
							className={classes.itemsContainer}
						>
							{unread.length < 1 ? (
								<Alert severity="info">
									No new messages in your inbox.
								</Alert>
							) : null}

							{unread
								.sort((a, b) => Number(b.id) - Number(a.id))
								.map((n) => (
									<Notification
										key={n.id}
										notification={n}
										onClose={handleClose}
										type={type}
									/>
								))}
						</Grid>
					</Grid>
				</Drawer>
			</Grid>
		</div>
	);
};

export default Notifications;

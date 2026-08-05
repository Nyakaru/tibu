import React from 'react';
import { useRouter } from 'next/router';
// @mui
import {
	Alert,
	IconButton,
	Avatar,
	ButtonBase,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Typography
} from '@mui/material';
// @icons
import {
	Image as ImageIcon,
	CalendarToday,
	Description,
	DoneAll,
	MarkChatRead
} from '@mui/icons-material';
// @components
import { getTimeEllapsed } from '@app/utilities/timeEllapsed';
// @local
import useStyles from './styles';

type TNotificationActions =
	| 'View proposal'
	| 'View calendar'
	| 'Confirm site visit date';

interface IViewProposalProps {
	message: string;
	link: string;
	text: TNotificationActions;
	onClose: () => void;
	id: string;
	createdAt: Date;
}

const NotificationMessage = ({
	message,
	link,
	text,
	onClose,
	id,
	createdAt
}: IViewProposalProps) => {
	const classes = useStyles();
	const router = useRouter();

	const performNoteAction = () => {
		onClose();
	};

	const markAsRead = () => {
		console.log('mark as read');
	};

	const Icon =
		text === 'View calendar'
			? CalendarToday
			: text === 'View proposal'
			? Description
			: text === 'Confirm site visit date'
			? DoneAll
			: ImageIcon;

	const performAction = () => {
		router.push(link);
		performNoteAction();
	};

	return (
		<ButtonBase onClick={performAction} sx={{ width: '100%' }}>
			<ListItem>
				<ListItemAvatar>
					<Avatar className={classes.iconWrapper}>
						<Icon htmlColor="white" />
					</Avatar>
				</ListItemAvatar>
				<ListItemText
					primaryTypographyProps={{
						className: classes.listPrimary
					}}
					secondaryTypographyProps={{
						className: classes.listSecondary
					}}
					primary={text}
					secondary={
						<>
							<Typography className={classes.message}>
								{message}
							</Typography>
							<Typography
								color="secondary"
								className={classes.time}
							>
								{getTimeEllapsed(
									new Date(createdAt),
									new Date()
								)}
							</Typography>
						</>
					}
				/>
				<IconButton onClick={markAsRead} sx={{ zIndex: 1000 }}>
					<MarkChatRead htmlColor="white" />
				</IconButton>
			</ListItem>
		</ButtonBase>
	);
};

interface IProps {
	notification: any;
	onClose: () => void;
	type: any;
}

const NoteAction = ({ notification, onClose, type }: IProps) => {
	const { action, message, id, projectId, meta = {} } = notification;
	const validAction = false;
	const text = '';
	const link = '';

	return validAction ? (
		<NotificationMessage
			onClose={onClose}
			message={message}
			link={link}
			text={text as TNotificationActions}
			id={id}
			createdAt={notification.createdAt}
		/>
	) : (
		<Alert severity="info">{message}</Alert>
	);
};

const UnreadNotification = ({ notification, onClose, type }: IProps) => {
	const classes = useStyles();
	const { id } = notification;

	return (
		<div key={id} className={classes.listItem}>
			<NoteAction
				onClose={onClose}
				notification={notification}
				type={type}
			/>
		</div>
	);
};

export default UnreadNotification;

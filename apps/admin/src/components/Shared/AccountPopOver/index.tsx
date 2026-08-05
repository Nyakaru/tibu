import React, { useRef, useState } from 'react';
import { pathOr } from 'ramda';
// @material-ui
import { alpha } from '@mui/material/styles';
import {
	Box,
	Divider,
	Typography,
	Avatar,
	IconButton,
	MenuItem,
	Stack
} from '@mui/material';
// @api
import { useStore } from '@logic/store';
// @components
import NavLink from '@components/utility-components/NavLink';
// @local
import MenuPopover from './MenuPopover';
import useStyles from './style';

function stringAvatar(name: string) {
	const nameSplit = name.split(' ');
	const firstLetter = pathOr('A', [0, 0], nameSplit);
	const secondLetter = pathOr('N', [1, 0], nameSplit);

	return {
		sx: {
			width: 32,
			height: 32
		},
		children: `${firstLetter.toLocaleUpperCase()}${secondLetter.toLocaleUpperCase()}`
	};
}

const AccountPopover = () => {
	const classes = useStyles();
	const anchorRef = useRef(null);
	const [open, setOpen] = useState(false);

	// example of how to use the store
	const { email, fullName } = useStore((state) => state);

	const handleOpen = () => {
		setOpen(true);
	};

	const handleClose = () => {
		setOpen(false);
	};

	const logout = async () => {
		console.log('logout');
	};

	const pageRole = '';

	return (
		<>
			<IconButton
				ref={anchorRef}
				onClick={handleOpen}
				sx={{
					bgcolor: (theme) => alpha(theme.palette.grey[200], 0.9),
					...(open && {
						'&:before': {
							zIndex: 1,
							content: "''",
							width: 32,
							height: 32,
							borderRadius: '50%',
							position: 'absolute',
							bgcolor: (theme) =>
								alpha(theme.palette.grey[900], 0.72)
						}
					})
				}}
			>
				<Avatar
					{...stringAvatar(`${fullName}`)}
					alt="user-profile-pic"
					className={classes.stringAvatar}
				/>
			</IconButton>

			<MenuPopover
				open={open}
				onClose={handleClose}
				anchorEl={anchorRef.current}
			>
				<Box sx={{ my: 1.5, px: 2.5 }}>
					<Typography variant="subtitle1" noWrap>
						{fullName}
					</Typography>
					<Typography
						variant="body2"
						sx={{ color: 'text.secondary' }}
						noWrap
					>
						{email}
					</Typography>
				</Box>

				<Divider sx={{ borderStyle: 'dashed' }} />

				<Stack spacing={0.5} sx={{ p: 1 }}>
					<NavLink color="inherit" href={`/${pageRole}`}>
						<MenuItem
							onClick={handleClose}
							sx={{
								typography: 'body2',
								py: 1,
								px: 2,
								borderRadius: 1
							}}
						>
							Home
						</MenuItem>
					</NavLink>
					<NavLink color="inherit" href={`/${pageRole}/profile`}>
						<MenuItem
							onClick={handleClose}
							sx={{
								typography: 'body2',
								py: 1,
								px: 2,
								borderRadius: 1
							}}
						>
							Profile
						</MenuItem>
					</NavLink>
				</Stack>

				<Divider sx={{ borderStyle: 'dashed' }} />

				<MenuItem
					onClick={logout}
					sx={{
						typography: 'body2',
						py: 1,
						px: 2,
						borderRadius: 1,
						m: 1
					}}
				>
					Logout
				</MenuItem>
			</MenuPopover>
		</>
	);
};

export default AccountPopover;

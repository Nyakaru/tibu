import React, { useState } from 'react';
import Paper from '@mui/material/Paper';
// components
// import PatientOverviewBody from '@components/patientOverview/otherDetails/Body';
// @mui
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import Button from '@mui/material/Button';
// @mui
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
// import Button from '@mui/material/Button';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Avatar from '@mui/material/Avatar';
import { RootStyle, classes } from './styles';
// props
interface IProps {
	fullName: string;
	date: string;
	image?: string;
}
const stringAvatar = (name: string) => {
	return {
		sx: {
			bgcolor: 'lightblue'
		},
		children: `${name.split(' ')[0][0]}${name.split(' ')[1][0]}`
	};
};
const StatusBar = () => {
	const [openOverView, setOpenOverView] = useState(false);
	const [hideButton, setHideButton] = useState(true);

	return (
		<RootStyle>
			{hideButton && (
				<div className={classes.drawer}>
					<Button
						variant="text"
						onClick={() => {
							setOpenOverView(true);
							setHideButton(!hideButton);
						}}
					>
						<ArrowDropDownIcon />
					</Button>
				</div>
			)}
			{openOverView && (
				<Paper elevation={2} className={classes.appbar}>
					<Grid>
						<div className={classes.header}>
							<div className={classes.body}>
								<Grid container spacing={2}>
									<Grid item xs={10}>
										<Typography variant="h5" gutterBottom>
											Overview
										</Typography>
									</Grid>
									<Grid item xs={2}>
										<Button
											variant="text"
											onClick={() => {
												setOpenOverView(!openOverView);
												setHideButton(!hideButton);
											}}
										>
											Hide <ChevronRightIcon />
										</Button>
									</Grid>
								</Grid>
								<br />
								<Grid container spacing={2}>
									<Grid item xs={2}>
										<Avatar
											{...stringAvatar('James Muriuki')}
										/>
									</Grid>
									<Grid item xs={6}>
										<Typography
											variant="subtitle1"
											component="div"
										>
											James Muriuki
										</Typography>
									</Grid>
								</Grid>
							</div>
							<Grid>
								<div className={classes.overview}>
									{/* <PatientOverviewBody /> */}
								</div>
							</Grid>
						</div>
					</Grid>
				</Paper>
			)}
		</RootStyle>
	);
};

export default StatusBar;

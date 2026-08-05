import React from 'react';
import Link from '@components/utility-components/NavLink';
// @mui
import { Paper, Grid, Typography } from '@mui/material';
// @constants
import { brandingLogo as logo } from '@app/constants/branding';
// @local
import Content from '@components/Layout/Content';
import useStyles from './styles';

const NotFound = () => {
	const classes = useStyles();

	return (
		<Content
			className={classes.container}
			containerClass={classes.contentContainer}
		>
			<Grid item md={12} xs={12}>
				<Paper elevation={2} style={{ padding: '20px' }}>
					<div className={classes.logoLink}>
						<Link className={classes.logoLink} href="/">
							<img
								src={logo}
								className={classes.logo}
								alt="logo"
							/>
						</Link>
					</div>
					<Typography variant="h5" align="center">
						<strong>404 Page</strong>
					</Typography>
				</Paper>
			</Grid>
		</Content>
	);
};

export default NotFound;

import React from 'react';
import NextLink from 'next/link';
// @mui
import { AppBar, Toolbar, Stack, Link } from '@mui/material';
// @components
import { brandName } from '@app/constants/branding';
import Notifications from '@components/Shared/Notifications';
import AccountPopover from '@components/Shared/AccountPopOver';
// @local
import AdvisorNav from './TopNav';
import useStyles from './styles';

type TRefererPages = 'advisorProperties' | 'advisorClients';

interface IProps {
	children?: React.ReactElement;
	disablePadding?: boolean | null;
	refererPage?: TRefererPages;
}

const Layout = ({ children, disablePadding, refererPage }: IProps) => {
	const classes = useStyles();

	const className = disablePadding
		? classes.mainIPPage
		: `${classes.main} ${
				refererPage === 'advisorProperties'
					? classes.mainAdvisorProperties
					: refererPage === 'advisorClients'
					? classes.mainAdvisorClients
					: ''
		  }`;

	return (
		<div className={classes.container}>
			<AppBar position="fixed" color="default" className={classes.appbar}>
				<Toolbar className={classes.toolbar}>
					<NextLink href="/advisor" passHref>
						<Link>
							<img
								src="/full_monotone.png"
								alt={brandName}
								className={classes.logo}
							/>
						</Link>
					</NextLink>
					<AdvisorNav />
					<Stack spacing={3} direction="row" alignItems="center">
						<Notifications type="" />
						<AccountPopover />
					</Stack>
				</Toolbar>
			</AppBar>
			<main {...{ className }}>{children}</main>
		</div>
	);
};

export default Layout;

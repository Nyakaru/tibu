import React from 'react';

import { pathToRegexp } from 'path-to-regexp';
// @next
import { useRouter } from 'next/router';
import { Backdrop, Box, CircularProgress, Typography } from '@mui/material';
// @logic

const safeRoutes = ['/', '/login', '/forgot-password'].map((path) =>
	pathToRegexp(path)
);

const adminRoutes = [
	'/register-patient',
	'/encounters/triage/:encounterId',
	'/encounters/overview/:encounterId',
	'/encounters/complaints/:encounterId',
	'/encounters/body-review/:encounterId',
	'/encounters/medical-history/:encounterId',
	'/encounters/examination/:encounterId',
	'/encounters/billing/:encounterId', // test
	'/users',
	'/patients',
	'/patients/:patientId',
	'/encounters',
	'/organisations',
	'/organisations/add-organisation',
	'/branches',
	'/branches/add-branch'
].map((path) => pathToRegexp(path));

const AuthCheck = ({ children }: { children: React.ReactElement }) => {
	const router = useRouter();
	const currentRoute = router.pathname;
	const isBrowser = typeof window !== 'undefined';

	const permissionNames = ['isSuper'];

	const hasAccess = () => {
		if (safeRoutes.some((checkRoute) => checkRoute.test(currentRoute))) {
			return true;
		}

		if (adminRoutes.some((checkRoute) => checkRoute.test(currentRoute))) {
			if (permissionNames.includes('isSuper')) {
				return true;
			}
		}

		return false;
	};

	const canAccess = hasAccess();

	if (isBrowser && canAccess === false) router.push('/login');

	// a loading component that prevents the page from rendering
	if (canAccess === false)
		return (
			<Backdrop open>
				<Box
					sx={{
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
						flexDirection: 'column'
					}}
				>
					<CircularProgress sx={{ mb: 2 }} />
					<Typography
						variant="overline"
						color="white"
						sx={{ color: '#fff' }}
					>
						Authenticating...
					</Typography>
				</Box>
			</Backdrop>
		);

	return children;
};

export default AuthCheck;

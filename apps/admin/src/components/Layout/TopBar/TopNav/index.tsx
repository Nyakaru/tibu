import * as React from 'react';
import NextLink from 'next/link';
import Box from '@mui/material/Box';
import { useRouter } from 'next/router';
import Button from '@mui/material/Button';

// @local
import MenuButton from './menu-button';
import { advisorPrefix, routes } from './routes';

const TopNavigation = () => {
	const { pathname } = useRouter();

	return (
		<Box
			sx={{
				flexGrow: 1,
				display: { xs: 'none', md: 'flex' }
			}}
		>
			{routes.map((route) => {
				const { subroutes, name, url } = route;

				if (subroutes) {
					return <MenuButton key={name} {...route} />;
				}
				const isActive = pathname.includes(
					(url.at(-1) === '/' && url.slice(0, -1)) || url
				);

				return (
					<NextLink
						key={name}
						href={`${advisorPrefix}${url}`}
						passHref
					>
						<Button
							variant="text"
							sx={{ my: 2, display: 'block', px: 4 }}
							color={isActive ? 'primary' : 'secondary'}
						>
							{name}
						</Button>
					</NextLink>
				);
			})}
		</Box>
	);
};

export default TopNavigation;

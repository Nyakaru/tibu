import isString from 'lodash/isString';
import { v4 as uuidv4 } from 'uuid';
import { ReactNode } from 'react';
// @mui
import { Box, Typography, Link } from '@mui/material';
//
import { Breadcrumbs, IBreadcrumbsProps } from './Breadcrumbs';

// ----------------------------------------------------------------------

interface Props extends IBreadcrumbsProps {
	actions?: Array<ReactNode>;
	heading: string;
	moreLink?: string | string[];
}

export const HeaderBreadcrumbs = ({
	links,
	actions = [],
	heading,
	moreLink = '' || [],
	sx,
	...other
}: Props) => {
	return (
		<Box sx={{ mb: 2, mt: 1, ...sx }}>
			<Box sx={{ display: 'flex', alignItems: 'center' }}>
				<Box sx={{ flexGrow: 1 }}>
					{links?.length > 0 && (
						<Breadcrumbs links={links} {...other} />
					)}
					<Typography variant="h4" gutterBottom>
						{heading}
					</Typography>
				</Box>
				{actions.map((action) => (
					<Box
						key={uuidv4()}
						sx={{ flexShrink: 0, marginRight: '10px' }}
					>
						<>{action}</>
					</Box>
				))}
			</Box>

			<Box sx={{ mt: 2 }}>
				{isString(moreLink) ? (
					<Link href={moreLink} target="_blank" variant="body2">
						{moreLink}
					</Link>
				) : (
					moreLink.map((href) => (
						<Link
							noWrap
							key={href}
							href={href}
							variant="body2"
							target="_blank"
							sx={{ display: 'table' }}
						>
							{href}
						</Link>
					))
				)}
			</Box>
		</Box>
	);
};

export * from './Breadcrumbs';

// @ts-nocheck
import { ReactElement } from 'react';
// next
import NextLink from 'next/link';
// @mui
import {
	Box,
	Link,
	Typography,
	BreadcrumbsProps,
	Breadcrumbs as MUIBreadcrumbs,
} from '@mui/material';

// ----------------------------------------------------------------------

type TLink = {
	href?: string;
	name: string;
	icon?: ReactElement;
};

type TLinkItemProps = {
	link: TLink;
};

function LinkItem({ link }: TLinkItemProps) {
	const { href = '', name, icon } = link;

	return (
		<NextLink href={href} passHref>
			<Link
				key={name}
				variant="body2"
				sx={{
					lineHeight: 2,
					display: 'flex',
					alignItems: 'center',
					color: 'text.primary',
					'& > div': { display: 'inherit' },
				}}
			>
				{icon && (
					<Box sx={{ mr: 1, '& svg': { width: 20, height: 20 } }}>
						<div>{icon}</div>
					</Box>
				)}
				<Typography
					variant="subtitle1"
					sx={{
						maxWidth: 260,
						overflow: 'hidden',
						whiteSpace: 'nowrap',
						color: 'secondary.main',
						textOverflow: 'ellipsis',
					}}
				>
					{name}
				</Typography>
			</Link>
		</NextLink>
	);
}

export interface IBreadcrumbsProps extends BreadcrumbsProps {
	links: TLink[];
	activeLast?: boolean;
}

export const Breadcrumbs = ({
	links,
	activeLast = false,
	...other
}: IBreadcrumbsProps) => {
	const currentLink = links[links.length - 1].name;

	const listDefault = links.map((link) => (
		<LinkItem key={link.name} link={link} />
	));

	const listActiveLast = links.map((link) => (
		<div key={link.name}>
			{link.name !== currentLink ? (
				<LinkItem link={link} />
			) : (
				<Typography
					variant="body1"
					sx={{
						maxWidth: 260,
						overflow: 'hidden',
						whiteSpace: 'nowrap',
						color: 'text.primary',
						textOverflow: 'ellipsis',
					}}
				>
					{currentLink}
				</Typography>
			)}
		</div>
	));

	return (
		<MUIBreadcrumbs
			separator={
				<Box
					component="span"
					sx={{
						width: 4,
						height: 4,
						borderRadius: '50%',
						bgcolor: 'text.disabled',
					}}
				/>
			}
			{...other}
		>
			{activeLast ? listDefault : listActiveLast}
		</MUIBreadcrumbs>
	);
};

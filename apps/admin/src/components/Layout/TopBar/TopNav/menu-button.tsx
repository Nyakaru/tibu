import * as React from 'react';
import NextLink from 'next/link';
import Box from '@mui/material/Box';
import Menu from '@mui/material/Menu';
import { useRouter } from 'next/router';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import ArrowRight from '@mui/icons-material/ChevronRightOutlined';
import ArrowDown from '@mui/icons-material/ArrowDropDownOutlined';

// @local
import { advisorPrefix } from './routes';

const BasicMenu = ({
	name,
	subroutes
}: {
	name: string;
	subroutes: { name: string; url: string }[];
}) => {
	const { pathname } = useRouter();
	const isActive = subroutes.some((route) => pathname.includes(route.url));
	const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
	const open = Boolean(anchorEl);
	const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<div>
			<Button
				variant="text"
				id="basic-button"
				aria-haspopup="true"
				endIcon={<ArrowDown />}
				onMouseOver={handleClick}
				aria-expanded={open ? 'true' : undefined}
				color={isActive ? 'primary' : 'secondary'}
				aria-controls={open ? 'basic-menu' : undefined}
				sx={{
					width: '100px',
					my: 2,
					zIndex: 9999,
					px: 4
				}}
			>
				{name}
			</Button>
			<Menu
				open={open}
				id="basic-menu"
				anchorEl={anchorEl}
				onClose={handleClose}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'center'
				}}
				transformOrigin={{
					vertical: 'bottom',
					horizontal: 'center'
				}}
				MenuListProps={{
					'aria-labelledby': 'basic-button'
				}}
				BackdropProps={{
					invisible: true,
					onMouseEnter: handleClose
				}}
				PaperProps={{
					elevation: 0,
					sx: {
						overflow: 'visible',
						background: 'transparent',
						boxShadow: 'none',
						pt: '55px',
						width: '200px'
					}
				}}
			>
				<Box
					sx={{
						background: 'white',
						filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.2))',
						borderRadius: '4px'
					}}
				>
					{subroutes.map((subroute) => (
						<NextLink
							key={subroute.name}
							href={`${advisorPrefix}${subroute.url}`}
							passHref
						>
							<MenuItem
								sx={{
									height: '40px',
									display: 'flex',
									justifyContent: 'space-between'
								}}
								onClick={handleClose}
							>
								{subroute.name}
								<ArrowRight fontSize="small" />
							</MenuItem>
						</NextLink>
					))}
				</Box>
			</Menu>
		</div>
	);
};

export default BasicMenu;

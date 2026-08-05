// @material-ui
import { Popover } from '@mui/material';
// @local
import useStyles, { ArrowStyle } from './style';

interface IProps {
	children: React.ReactNode;
	open: boolean;
	onClose: () => void;
	anchorEl: null | HTMLElement;
}

const MenuPopover = ({
	children,
	onClose,
	anchorEl,
	open,
	...other
}: IProps) => {
	const classes = useStyles();

	return (
		<Popover
			anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
			transformOrigin={{ vertical: 'top', horizontal: 'right' }}
			PaperProps={{
				classes: {
					root: classes.pop
				}
			}}
			{...other}
			open={open}
			onClose={onClose}
			anchorEl={anchorEl}
		>
			<ArrowStyle className="arrow" />
			{children}
		</Popover>
	);
};

export default MenuPopover;

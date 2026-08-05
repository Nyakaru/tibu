// @mui;
import { MenuItem } from '@mui/material';

export const MenuItemHead = ({
	title = 'Select an Option',
}: {
	title?: string;
}) =>
	title ? (
		<MenuItem value="" disabled>
			{title}
		</MenuItem>
	) : null;

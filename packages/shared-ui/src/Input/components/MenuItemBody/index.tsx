// @mui
import { MenuItem } from '@mui/material';

export type TMenuItemsProps = { value: string; label: string };

export const getMenuItemBody = ({
	menuItems,
}: {
	menuItems: TMenuItemsProps[];
}) =>
	menuItems?.map((menuItem) => (
		<MenuItem key={menuItem.value} value={menuItem.value}>
			{menuItem.label}
		</MenuItem>
	)) || [];

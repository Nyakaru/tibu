// @local
import { getMenuItemBody, TMenuItemsProps } from '../MenuItemBody';
import { MenuItemHead } from '../MenuItemHead';

export const MenuItem = ({
	title,
	menuItems,
}: {
	title?: string;
	menuItems: TMenuItemsProps[];
}) => [MenuItemHead({ title }), getMenuItemBody({ menuItems })];

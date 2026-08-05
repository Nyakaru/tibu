// @mui
import { TextField, TextFieldProps } from '@mui/material';
// @local
import { numberFormattedInput } from './NumberInput';
import { MenuItem } from './components/MenuItem';
import { TMenuItemsProps } from './components/MenuItemBody';

const style = {
	boxShadow: '0 0 6px #bbb1 inset',
	background: '#fefefe',
};

export const Input = ({
	children,
	isNumeric,
	menuItems,
	decimalScale,
	menuItemTitle,
	...otherProps
}: {
	children?: React.ReactNode;
	isNumeric?: boolean;
	menuItems?: TMenuItemsProps[];
	decimalScale?: number;
	menuItemTitle?: string;
} & TextFieldProps) => (
	<TextField
		color="info"
		select={!!(menuItems || children)}
		fullWidth
		{...otherProps}
		InputProps={{
			style,
			inputProps: {
				decimalScale,
				...otherProps.inputProps,
			},
			// @ts-expect-error - Could not find a fix for this
			inputComponent: isNumeric ? numberFormattedInput : undefined,
			...otherProps.InputProps,
		}}
	>
		{menuItems ? MenuItem({ title: menuItemTitle, menuItems }) : children}
	</TextField>
);

export * from './NumberStepper';
export * from './PhoneInput';

// @form
import { FieldError, Controller } from 'react-hook-form';
// @mui
import { TextFieldProps } from '@mui/material';
// @local
import { Input } from '../Input';
import { TMenuItemsProps } from '../Input/components/MenuItemBody';

export interface IInputControllerProps {
	name: string;
	error?: FieldError;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	control: any;
	isPhone?: boolean;
	isNumeric?: boolean;
	menuItems?: TMenuItemsProps[];
	decimalScale?: number;
	menuItemTitle?: string;
}

export const InputController = ({
	name,
	error,
	control,
	isPhone,
	isNumeric,
	menuItems,
	decimalScale,
	menuItemTitle,
	...otherProps
}: IInputControllerProps & Omit<TextFieldProps, 'error'>) => (
	<Controller
		{...{ name, control }}
		render={(
			{ field, formState: { errors } },
			hasError = error || errors[name],
			{ helperText } = otherProps
		) => (
			<Input
				{...{
					...field,
					isPhone,
					isNumeric,
					menuItems,
					decimalScale,
					menuItemTitle,
					...otherProps,
				}}
				error={!!hasError}
				helperText={helperText || hasError?.message}
			/>
		)}
	/>
);

export * from './PhoneInputController';
export * from './DateInputController';

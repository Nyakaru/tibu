// @form
import { Controller, FieldError } from 'react-hook-form';
// @mui
import { matchIsValidTel } from 'mui-tel-input';
// @local
import { IPhoneInputProps, PhoneInput } from '../Input/PhoneInput';

export interface IPhoneControllerProps {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	control: any;
	name: string;
	error?: FieldError;
}

export const PhoneInputController = ({
	name,
	error,
	control,
	...rest
}: IPhoneControllerProps & Omit<IPhoneInputProps, 'error'>) => (
	<Controller
		name={name}
		rules={{ validate: matchIsValidTel }}
		render={(props) => (
			<PhoneInput
				{...props.field}
				error={Boolean(error || props.formState.errors[name])}
				helperText={
					(error && error.message) ||
					props.formState.errors[name]?.message
						? 'Please enter a valid contact number'
						: undefined
				}
				{...rest}
			/>
		)}
		control={control}
	/>
);

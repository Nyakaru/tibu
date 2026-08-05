import { Controller, FieldError } from 'react-hook-form';
// @mui
import { TextField } from '@mui/material';
import { DesktopDatePicker, DesktopDatePickerProps } from '@mui/lab';
// @local
export interface IDateControllerProps
	extends Omit<DesktopDatePickerProps, 'value' | 'onChange' | 'renderInput'> {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	control: any;
	name: string;
	error?: FieldError;
}

export const DateInputController = ({
	name,
	error,
	control,
	label,
	...rest
}: IDateControllerProps) => (
	<Controller
		name={name}
		control={control}
		defaultValue={new Date()}
		render={({ field: { value, onChange }, formState: { errors } }) => (
			<DesktopDatePicker
				{...rest}
				label={label}
				onChange={(date) => {
					onChange(date);
				}}
				value={value}
				renderInput={(params) => (
					<TextField
						fullWidth
						{...params}
						error={Boolean(error?.message || errors[name])}
						helperText={error?.message || errors[name]?.message}
					/>
				)}
			/>
		)}
	/>
);

// @ts-nocheck
import { MuiTelInput, MuiTelInputProps } from 'mui-tel-input';
import { styled } from '@mui/material/styles';

const StyledInput = styled(MuiTelInput)(() => ({
	margin: 0,
}));

export type IPhoneInputProps = Omit<MuiTelInputProps, 'defaultCountry'>;

export const PhoneInput = (props: IPhoneInputProps) => (
	<StyledInput
		margin="normal"
		variant="outlined"
		fullWidth
		label="Contact Number"
		error={props.error}
		helperText={props.helperText}
		forceCallingCode
		disableFormatting
		{...props}
		defaultCountry="KE"
	/>
);

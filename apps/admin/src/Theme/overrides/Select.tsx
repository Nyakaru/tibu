// @mui
import { Theme } from '@mui/material/styles';
// @local
import { InputSelectIcon } from './CustomIcons';

// eslint-disable-next-line @typescript-eslint/naming-convention,@typescript-eslint/no-unused-vars
export default function Select(theme: Theme) {
	return {
		MuiSelect: {
			defaultProps: {
				IconComponent: InputSelectIcon
			},

			styleOverrides: {
				root: {}
			}
		}
	};
}

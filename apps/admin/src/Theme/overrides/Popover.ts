// @material-ui
import { Theme } from '@mui/material/styles';

// eslint-disable-next-line @typescript-eslint/naming-convention
export default function Popover(theme: Theme) {
	return {
		MuiPopover: {
			styleOverrides: {
				paper: {
					boxShadow: theme.customShadows.z12
				}
			}
		}
	};
}

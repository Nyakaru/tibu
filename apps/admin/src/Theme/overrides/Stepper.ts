// @material-ui
import { Theme } from '@mui/material/styles';

// eslint-disable-next-line @typescript-eslint/naming-convention
export default function Stepper(theme: Theme) {
	return {
		MuiStepConnector: {
			styleOverrides: {
				line: {
					borderColor: theme.palette.divider
				}
			}
		}
	};
}

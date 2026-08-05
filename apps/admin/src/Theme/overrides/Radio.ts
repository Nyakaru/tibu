// @material-ui
import { Theme } from '@mui/material/styles';

// eslint-disable-next-line @typescript-eslint/naming-convention
export default function Radio(theme: Theme) {
	return {
		MuiRadio: {
			styleOverrides: {
				root: {
					padding: theme.spacing(1),
					svg: {
						fontSize: 24,
						'&[font-size=small]': {
							fontSize: 20
						}
					}
				}
			}
		}
	};
}

// @material-ui
import { Theme } from '@mui/material/styles';

// eslint-disable-next-line @typescript-eslint/naming-convention
export default function Menu(theme: Theme) {
	return {
		MuiMenuItem: {
			styleOverrides: {
				root: {
					'&.Mui-selected': {
						backgroundColor: theme.palette.action.selected,
						'&:hover': {
							backgroundColor: theme.palette.action.hover
						}
					}
				}
			}
		}
	};
}

// @material-ui
import { Theme } from '@mui/material/styles';

// eslint-disable-next-line @typescript-eslint/naming-convention
export default function Tooltip(theme: Theme) {
	const isLight = theme.palette.mode === 'light';

	return {
		MuiTooltip: {
			styleOverrides: {
				tooltip: {
					backgroundColor: theme.palette.grey[isLight ? 800 : 700]
				},
				arrow: {
					color: theme.palette.grey[isLight ? 800 : 700]
				}
			}
		}
	};
}

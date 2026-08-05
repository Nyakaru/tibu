// @material-ui
import { Theme } from '@mui/material/styles';

// eslint-disable-next-line @typescript-eslint/naming-convention
export default function Skeleton(theme: Theme) {
	return {
		MuiSkeleton: {
			defaultProps: {
				animation: 'wave'
			},

			styleOverrides: {
				root: {
					backgroundColor: theme.palette.background.neutral
				}
			}
		}
	};
}

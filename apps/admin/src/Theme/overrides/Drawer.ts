// @material-ui
import { alpha, Theme } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/naming-convention
export default function Drawer(theme: Theme) {
	const isLight = theme.palette.mode === 'light';

	return {
		MuiDrawer: {
			styleOverrides: {
				modal: {
					'&[role="presentation"]': {
						'& .MuiDrawer-paperAnchorLeft': {
							boxShadow: `8px 24px 24px 12px ${alpha(
								theme.palette.grey[900],
								isLight ? 0.16 : 0.48
							)}`
						},
						'& .MuiDrawer-paperAnchorRight': {
							boxShadow: `-8px 24px 24px 12px ${alpha(
								theme.palette.grey[900],
								isLight ? 0.16 : 0.48
							)}`
						}
					}
				}
			}
		}
	};
}

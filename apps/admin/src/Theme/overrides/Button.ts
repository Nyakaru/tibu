// @material-ui
import { Theme } from '@mui/material/styles';

// eslint-disable-next-line @typescript-eslint/naming-convention
export default function Button(theme: Theme) {
	return {
		MuiButton: {
			styleOverrides: {
				root: {
					'&:hover': {
						boxShadow: 'none'
					}
				},
				sizeLarge: {
					height: 48
				},
				containedSizeSmall: {
					color: theme.palette.common.white
				},
				// contained
				containedInherit: {
					color: theme.palette.grey[800],
					boxShadow: theme.customShadows.z8,
					'&:hover': {
						backgroundColor: theme.palette.grey[400]
					}
				},
				containedPrimary: {
					boxShadow: theme.customShadows.primary
				},
				containedSecondary: {
					boxShadow: theme.customShadows.secondary
				},
				containedInfo: {
					boxShadow: theme.customShadows.info
				},
				containedSuccess: {
					boxShadow: theme.customShadows.success
				},
				containedWarning: {
					boxShadow: theme.customShadows.warning,
					color: '#000'
				},
				containedError: {
					boxShadow: theme.customShadows.error
				},
				// outlined
				outlinedInherit: {
					border: `1px solid ${theme.palette.grey[500_32]}`,
					'&:hover': {
						backgroundColor: theme.palette.action.hover
					}
				},
				textInherit: {
					color: theme.palette.text.secondary,
					'&:hover': {
						backgroundColor: theme.palette.action.hover
					}
				}
			}
		}
	};
}

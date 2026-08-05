import { ReactNode } from 'react';
// @mui
import { CssBaseline } from '@mui/material';
import {
	createTheme,
	ThemeProvider as MUIThemeProvider,
	StyledEngineProvider
} from '@mui/material/styles';
// @local
import palette from './palette';
import typography from './typography';
import breakpoints from './breakpoints';
import componentsOverride from './overrides';
import shadows, { customShadows } from './shadows';

type TProps = {
	children: ReactNode;
};

// eslint-disable-next-line @typescript-eslint/naming-convention
export default function ThemeProvider({ children }: TProps) {
	const theme = createTheme({
		palette: palette.light,
		typography,
		breakpoints,
		shape: { borderRadius: 8 },
		shadows: shadows.light,
		customShadows: customShadows.light
	});

	theme.components = componentsOverride(theme);

	return (
		<StyledEngineProvider injectFirst>
			<MUIThemeProvider theme={theme}>
				<CssBaseline />
				{children}
			</MUIThemeProvider>
		</StyledEngineProvider>
	);
}

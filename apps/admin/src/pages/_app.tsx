import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.min.css';
import 'simplebar/src/simplebar.css';
import 'react-phone-input-2/lib/material.css';
import type { AppProps } from 'next/app';
import { Analytics as NextAnalytics } from '@vercel/analytics/react';
import Head from 'next/head';
import type { ReactElement, ReactNode } from 'react';
import type { NextPage } from 'next';
import * as Sentry from '@sentry/browser';
import { ReactQueryDevtools } from 'react-query/devtools';
import { QueryClient, QueryClientProvider } from 'react-query';
// @material-ui
import CssBaseline from '@mui/material/CssBaseline';
import { Theme, StyledEngineProvider } from '@mui/material/styles';
import { LocalizationProvider } from '@mui/x-date-pickers';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
// @logic
import * as segment from '@app/utilities/segment';
// @components
import ThemeProvider from '@app/Theme';
import PathValidator from '@app/PathValidator';
import Authenticate from '@components/Authenticate';
import { RecoilRoot } from 'recoil';
import '@app/styles/globals.css';
import '@app/styles/places.css';
import 'react-phone-number-input/style.css';

declare module '@mui/styles/defaultTheme' {
	// eslint-disable-next-line @typescript-eslint/no-empty-interface
	interface IDefaultTheme extends Theme {}
}

type TNextPageWithLayout = NextPage & {
	getLayout?: (page: ReactElement) => ReactNode;
};

type TAppPropsWithLayout = AppProps & {
	Component: TNextPageWithLayout;
};

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false
		}
	}
});

const App = ({ Component, pageProps }: TAppPropsWithLayout) => {
	if (process.env.NEXT_PUBLIC_ENVIRONMENT !== 'development') {
		Sentry.init({
			dsn: process.env.NEXT_PUBLIC_SENTRY,
			environment: process.env.NEXT_PUBLIC_ENVIRONMENT
		});
	}

	segment.load(process.env.NEXT_PUBLIC_SEGMENT_KEY);

	React.useEffect(() => {
		// Remove the server-side injected CSS.
		const jssStyles = document.querySelector('#jss-server-side');

		if (jssStyles && jssStyles.parentElement) {
			jssStyles.parentElement.removeChild(jssStyles);
		}
	}, []);

	// Use the layout defined at the page level, if available
	const getLayout = Component.getLayout ?? ((page) => page);

	return (
		<>
			<Head>
				<title>Tibu Plus</title>
				{/* General PWA */}
				<link rel="manifest" href="/manifest.json" />
				<link rel="icon" type="image/png" href="/logo.jpeg" />
				<meta
					name="viewport"
					content="minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, user-scalable=no, viewport-fit=cover"
				/>
			</Head>

			<StyledEngineProvider injectFirst>
				<ThemeProvider>
					<ToastContainer limit={3} />
					<LocalizationProvider dateAdapter={AdapterDateFns}>
						<QueryClientProvider client={queryClient}>
							{/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
							<CssBaseline />
							<RecoilRoot>
								<Authenticate>
									<PathValidator>
										<>
											{getLayout(
												<Component {...pageProps} />
											)}
										</>
									</PathValidator>
								</Authenticate>
							</RecoilRoot>
							<ReactQueryDevtools initialIsOpen={false} />
						</QueryClientProvider>
					</LocalizationProvider>
				</ThemeProvider>
			</StyledEngineProvider>
			<NextAnalytics />
		</>
	);
};

export default App;

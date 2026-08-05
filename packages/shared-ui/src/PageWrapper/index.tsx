import Head from 'next/head';
import { forwardRef, ReactNode } from 'react';
// @mui
import { Box } from '@mui/material';

// ----------------------------------------------------------------------

export interface IPageWrapperProps {
	children: ReactNode;
	title: string;
}

export const PageWrapper = forwardRef<HTMLDivElement, IPageWrapperProps>(
	({ children, title, ...other }, ref) => (
		<>
			<Head>
				<title>{`${title} | Tibu Plus`}</title>
				{/* {meta} */}
			</Head>

			<Box ref={ref} {...other}>
				<>{children}</>
			</Box>
		</>
	)
);

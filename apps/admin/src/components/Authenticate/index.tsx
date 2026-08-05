import * as React from 'react';
import { useMount } from 'react-use';
// @mui
import { styled } from '@mui/material/styles';
import { CircularProgress } from '@mui/material';
// @logic
import { reAuthenticateClient } from '@logic/api/client';

export interface ITemplateProps {
	children: JSX.Element;
}

const Authenticate = ({ children }: ITemplateProps) => {
	const [state, setState] = React.useState('');

	useMount(() => {
		try {
			const authenticateUser = async () => {
				setState('loading');
				await reAuthenticateClient();
				setState('done');
			};

			authenticateUser();
		} catch (err) {
			console.log('Error in Authenticate', err);
		}
	});

	const Loader = styled('div')(() => ({
		zIndex: 1000,
		position: 'fixed',
		backgroundColor: 'white',
		height: '100vh',
		width: '100vw',
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'center',
		alignItems: 'center'
	}));

	return (
		<>
			{state === 'loading' ? (
				<Loader>
					<CircularProgress color="secondary" />
				</Loader>
			) : state === 'done' ? (
				children
			) : (
				<div />
			)}
		</>
	);
};

export default Authenticate;

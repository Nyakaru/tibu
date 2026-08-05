import { MouseEventHandler } from 'react';
import Button from '@mui/material/Button';

export interface ITabButtonController {
	onclick?: MouseEventHandler<HTMLButtonElement> | undefined;
	title: string;
}

export const TabButton = ({ onclick, title }: ITabButtonController) => {
	return (
		<Button onClick={onclick} variant="text">
			{title}
		</Button>
	);
};

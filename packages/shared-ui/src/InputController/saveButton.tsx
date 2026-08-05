import { MouseEventHandler } from 'react';
import Button from '@mui/material/Button';

export interface ISaveButtonController {
	onclick?: MouseEventHandler<HTMLButtonElement> | undefined;
	title: string;
}

export const SaveButton = ({ onclick, title }: ISaveButtonController) => {
	return (
		<Button onClick={onclick} variant="contained" color="primary">
			{title}
		</Button>
	);
};

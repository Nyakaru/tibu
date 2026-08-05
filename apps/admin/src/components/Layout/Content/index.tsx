import * as React from 'react';
import classNames from 'classnames';
// @mui
import Grid, {
	GridDirection,
	GridSpacing,
	GridProps
} from '@mui/material/Grid';
// @local
import useStyles from './styles';

interface IProps extends GridProps {
	containerClass?: string;
	children: React.ReactNode;
	className?: string;
	spacing?: GridSpacing;
	direction?: GridDirection;
	container?: boolean;
}

const Content = ({ className, children, ...rest }: IProps) => {
	const classes = useStyles(rest);
	const content = classNames(classes.content, className);

	return (
		<div className={content}>
			<Grid spacing={10} container {...rest}>
				{children}
			</Grid>
		</div>
	);
};

export default Content;

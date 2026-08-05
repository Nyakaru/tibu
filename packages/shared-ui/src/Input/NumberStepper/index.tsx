// @ts-nocheck
import { Add, Remove } from '@mui/icons-material';
import {
	IconButton,
	Stack,
	Input,
	styled,
	Divider,
	Typography,
	InputProps,
	Grid,
} from '@mui/material';

interface INumberStepperProps extends InputProps {
	value?: number;
	innerText: string;
	outerText: string;
	decrement: () => void;
	increment: () => void;
}

export const StyledStack = styled(Stack)(({ theme }) => ({
	backgroundColor: theme.palette.background.default,
	borderRadius: theme.shape.borderRadius,
	padding: '5px 10px',
	width: '65%',
}));

export const StyledInput = styled(Input)(() => ({
	width: '64px',
	fontSize: '36px',
	fontWeight: 'bold',
	padding: '0',
	margin: '0',
}));

export const StyledInnerText = styled(Typography)(({ theme }) => ({
	color: theme.palette.text.primary,
}));

export const StyledOuterText = styled(Typography)(({ theme }) => ({
	width: '100%',
	color: theme.palette.text.primary,
}));

export const NumberStepper = ({
	decrement,
	increment,
	innerText,
	outerText,
	value,
	...rest
}: INumberStepperProps) => {
	return (
		<Grid container direction="row" spacing={2} alignItems="center">
			<Grid
				item
				flex="1"
				container
				alignItems="center"
				justifyContent="center"
				minWidth="160px"
			>
				<Grid item>
					<IconButton
						color="primary"
						size="small"
						onClick={decrement}
					>
						<Remove />
					</IconButton>
				</Grid>
				<Grid item>
					<StyledInput
						{...rest}
						value={value}
						disableUnderline
						inputProps={{
							style: {
								textAlign: 'center',
								fontSize: '30px',
							},
						}}
					/>
				</Grid>
				<Grid item>
					<IconButton
						color="primary"
						size="small"
						onClick={increment}
					>
						<Add />
					</IconButton>
				</Grid>
			</Grid>
			<Grid
				item
				flex="auto"
				sx={{ maxWidth: '10px' }}
				display={{
					xs: 'none',
				}}
			>
				<Divider
					variant="middle"
					orientation="vertical"
					flexItem
					style={{ height: '46px', marginTop: '6px' }}
				/>
			</Grid>
			<Grid
				item
				width={{
					xs: '100%',
					sm: 'auto',
				}}
			>
				<StyledInnerText variant="body2">{innerText}</StyledInnerText>
			</Grid>
			<Grid
				item
				flex="auto"
				sx={{ maxWidth: '10px' }}
				display={{
					xs: 'none',
				}}
			>
				<Divider
					variant="middle"
					orientation="vertical"
					flexItem
					style={{ height: '46px', marginTop: '6px' }}
				/>
			</Grid>
			<Grid
				item
				flex="2"
				width={{
					xs: '100%',
					sm: 'auto',
				}}
			>
				<StyledOuterText variant="body2">{outerText}</StyledOuterText>
			</Grid>
		</Grid>
	);
};

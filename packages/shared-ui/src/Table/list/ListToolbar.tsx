// @ts-nocheck
// @mui
import { useTheme, styled } from '@mui/material/styles';
import {
	Toolbar,
	Tooltip,
	IconButton,
	Typography,
	InputAdornment,
	OutlinedInputProps,
	TextField,
} from '@mui/material';
// components
import { Iconify } from '../../Iconify';
// @mui

// ----------------------------------------------------------------------

interface IInputStyleProps extends OutlinedInputProps {
	stretchStart?: number;
}

const InputStyle = styled(TextField, {
	shouldForwardProp: (prop) => prop !== 'stretchStart',
})<IInputStyleProps>(({ stretchStart, theme }) => ({
	'& .MuiOutlinedInput-root': {
		transition: theme.transitions.create(['box-shadow', 'width'], {
			easing: theme.transitions.easing.easeInOut,
			duration: theme.transitions.duration.shorter,
		}),
		'&.Mui-focused': {
			// boxShadow: theme.customShadows.z12,
		},
		...(stretchStart && {
			width: stretchStart,
			'&.Mui-focused': {
				// boxShadow: theme.customShadows.z12,
				[theme.breakpoints.up('sm')]: {
					width: stretchStart + 60,
				},
			},
		}),
	},
	'& fieldset': {
		borderWidth: `1px !important`,
		// borderColor: `${theme.palette.grey[500_32]} !important`,
	},
}));

// ----------------------------------------------------------------------

const RootStyle = styled(Toolbar)(({ theme }) => ({
	height: 96,
	display: 'flex',
	justifyContent: 'space-between',
	padding: theme.spacing(0, 1, 0, 3),
}));

// ----------------------------------------------------------------------

type Props = {
	numSelected: number;
	filterName: string;
	onFilterName: (value: string) => void;
	onDeleteProducts: () => void;
	searchText: string;
};

export default function ListToolbar({
	numSelected,
	filterName,
	onFilterName,
	onDeleteProducts,
	searchText,
}: Props) {
	const theme = useTheme();
	const isLight = theme.palette.mode === 'light';

	return (
		<RootStyle
			sx={{
				...(numSelected > 0 && {
					color: isLight ? 'primary.main' : 'text.primary',
					bgcolor: isLight ? 'primary.lighter' : 'primary.dark',
				}),
			}}
		>
			{numSelected > 0 ? (
				<Typography component="div" variant="subtitle1">
					{numSelected} selected
				</Typography>
			) : (
				<InputStyle
					stretchStart={240}
					value={filterName}
					onChange={(event) => onFilterName(event.target.value)}
					placeholder={`Search ${searchText}...`}
					InputProps={{
						startAdornment: (
							<InputAdornment position="start">
								<Iconify
									icon="eva:search-fill"
									sx={{
										color: 'text.secondary',
										width: 20,
										height: 20,
									}}
								/>
							</InputAdornment>
						),
					}}
				/>
			)}

			{numSelected > 0 ? (
				<Tooltip title="Delete">
					<IconButton onClick={onDeleteProducts}>
						<Iconify icon="eva:trash-2-outline" />
					</IconButton>
				</Tooltip>
			) : (
				<Tooltip title="Filter list">
					<IconButton>
						<Iconify icon="ic:round-filter-list" />
					</IconButton>
				</Tooltip>
			)}
		</RootStyle>
	);
}

// @mui
import {
	Box,
	Checkbox,
	TableRow,
	TableCell,
	TableHead,
	TableSortLabel,
} from '@mui/material';

// ----------------------------------------------------------------------

type Props = {
	order: 'asc' | 'desc';
	orderBy: string;
	rowCount: number;
	headLabel: Record<string, string | unknown>[];
	numSelected: number;
	onRequestSort: (property: string) => void;
	onSelectAllClick: (checked: boolean) => void;
	allowSelect?: boolean;
};

const visuallyHidden = {
	border: 0,
	clip: 'rect(0 0 0 0)',
	height: '1px',
	margin: -1,
	overflow: 'hidden',
	padding: 0,
	position: 'absolute',
	whiteSpace: 'nowrap',
	width: '1px',
} as const;

export default function ListHead({
	order,
	orderBy,
	rowCount,
	headLabel,
	numSelected,
	onRequestSort,
	onSelectAllClick,
	allowSelect,
}: Props) {
	return (
		<TableHead>
			<TableRow>
				{allowSelect && (
					<TableCell color="primary.main" padding="checkbox">
						<Checkbox
							indeterminate={
								numSelected > 0 && numSelected < rowCount
							}
							checked={rowCount > 0 && numSelected === rowCount}
							onChange={(e) => onSelectAllClick(e.target.checked)}
						/>
					</TableCell>
				)}
				{headLabel.map((headCell) => (
					<TableCell
						key={String(headCell.id)}
						align={headCell.alignRight ? 'right' : 'left'}
						sortDirection={orderBy === headCell.id ? order : false}
					>
						<TableSortLabel
							hideSortIcon
							active={orderBy === headCell.id}
							direction={orderBy === headCell.id ? order : 'asc'}
							onClick={() => onRequestSort(String(headCell.id))}
						>
							{headCell.label != null
								? String(headCell.label)
								: ''}
							{orderBy === headCell.id ? (
								<Box sx={{ ...visuallyHidden }}>
									{order === 'desc'
										? 'sorted descending'
										: 'sorted ascending'}
								</Box>
							) : null}
						</TableSortLabel>
					</TableCell>
				))}
			</TableRow>
		</TableHead>
	);
}

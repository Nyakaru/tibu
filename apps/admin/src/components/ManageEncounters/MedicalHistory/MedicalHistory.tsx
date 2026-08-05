import { useGetEntities } from '@app/api/entityQueryHooks';
import {
	TableContainer,
	Table,
	TableBody,
	TableRow,
	TableCell,
	Typography,
	Box
} from '@mui/material';
import { ListHead, SearchNotFound, useTableActions } from 'shared-ui';
import { MedicalHistoryTypes, TimeFormatter } from 'shared-utils';

const tableColumns = [
	{ id: 'name', label: 'Name Of medication', alignRight: false },
	{ id: 'medicationDate', label: 'Date of medication', alignRight: false },
	{ id: 'createdAt', label: 'Encounter Date', alignRight: false }
];

const MedicalHistory = ({ encounterId }: { encounterId: string }) => {
	const {
		page,
		selected,
		rowsPerPage,
		emptyRows,
		filteredDataList,
		isNotFound
	} = useTableActions<any>();

	const medicalHistory =
		useGetEntities<MedicalHistoryTypes.IMedicalHistoryRead>(
			'medical-history',
			{
				encounterId
			}
		)?.data;

	return (
		<TableContainer sx={{ minWidth: 800 }}>
			<Table>
				<ListHead
					order="asc"
					orderBy=""
					headLabel={tableColumns}
					rowCount={filteredDataList.length}
					numSelected={selected.length}
					onRequestSort={() => {
						console.log('request sort');
					}}
					onSelectAllClick={() => {
						console.log('select all click');
					}}
				/>
				<TableBody>
					{medicalHistory
						?.slice(
							page * rowsPerPage,
							page * rowsPerPage + rowsPerPage
						)
						.map((row) => {
							const { id, medicationDate, createdAt, name } = row;

							return (
								<TableRow
									key={id}
									tabIndex={-1}
									role="checkbox"
								>
									<TableCell>
										<Typography variant="subtitle2" noWrap>
											{name}
										</Typography>
									</TableCell>
									<TableCell>
										<Typography variant="subtitle2" noWrap>
											{TimeFormatter.fDateTimeSuffix(
												medicationDate
											)}
										</Typography>
									</TableCell>
									<TableCell>
										<Typography variant="subtitle2" noWrap>
											{TimeFormatter.fDate(createdAt)}
										</Typography>
									</TableCell>
								</TableRow>
							);
						})}
					{emptyRows > 0 && (
						<TableRow style={{ height: 53 * emptyRows }}>
							<TableCell colSpan={6} />
						</TableRow>
					)}
				</TableBody>

				{isNotFound && (
					<TableBody>
						<TableRow>
							<TableCell align="center" colSpan={6}>
								<Box sx={{ py: 3 }}>
									<SearchNotFound searchQuery="" />
								</Box>
							</TableCell>
						</TableRow>
					</TableBody>
				)}
			</Table>
		</TableContainer>
	);
};

export default MedicalHistory;

// @mui
import {
	Box,
	Card,
	Table,
	TableRow,
	Checkbox,
	TableBody,
	TableCell,
	Container,
	Typography,
	TableContainer,
	TablePagination,
	Button
} from '@mui/material';
// utils
// components
import {
	HeaderBreadcrumbs,
	Iconify,
	ListHead,
	ListToolbar,
	Scrollbar,
	SearchNotFound,
	useTableActions
} from 'shared-ui';
// sections
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useGetEntities } from '@app/api/entityQueryHooks';
import NewEncounter from '@components/ManageEncounters/NewEncounterPopup';

// ----------------------------------------------------------------------

const tableColumns = [
	{ id: 'firstName', label: 'Full Name', alignRight: false },
	{ id: 'gender', label: 'Gender', alignRight: false },
	{ id: 'phone', label: 'Phone', alignRight: false },
	{ id: 'email', label: 'Email', alignRight: false },
	{ id: '', label: '', alignRight: false }
];

export default function PatientsList() {
	const {
		// state
		page,
		order,
		selected,
		filterValues,
		dataList,
		rowsPerPage,
		orderBy,
		// state methods
		setDataList,
		setPage,
		setFilterValues,
		// variables
		emptyRows,
		filteredDataList,
		isNotFound,
		// methods
		handleChangeRowsPerPage,
		handleClick,
		handleRequestSort,
		handleSelectAllClick
	} = useTableActions<any>();
	const router = useRouter();
	const { filterName, filterValue } = filterValues;
	const [open, setOpen] = useState(false);
	const [patientId, setPatientId] = useState('');

	const patients = useGetEntities('patient-registrations')?.data;
	const handleSinglePatient = (id: number) => {
		router.push(`/patients/${id}`);
	};

	useEffect(() => {
		if (patients?.length) {
			setDataList(patients);
		}
	}, [patients?.length]);

	const handleFilterByName = (filterNames: string) => {
		setFilterValues({ filterName: 'name', filterValue: filterNames });
	};

	return (
		<Container maxWidth={false}>
			<HeaderBreadcrumbs
				heading="Patients List"
				links={[]}
				actions={[
					<Button
						key={uuidv4()}
						onClick={() => router.push('/register-patient')}
						variant="contained"
						startIcon={<Iconify icon="eva:plus-fill" />}
					>
						New Registration
					</Button>
				]}
			/>

			<Card>
				<ListToolbar
					numSelected={selected.length}
					filterName={filterValue}
					onFilterName={handleFilterByName}
					onDeleteProducts={() => {
						console.log('delete');
					}}
					searchText="Patient"
				/>

				<Scrollbar>
					<TableContainer sx={{ minWidth: 800 }}>
						<Table>
							<ListHead
								order={order}
								orderBy={orderBy}
								headLabel={tableColumns}
								rowCount={dataList.length}
								numSelected={selected.length}
								onRequestSort={handleRequestSort}
								onSelectAllClick={handleSelectAllClick}
								allowSelect
							/>

							<TableBody>
								{filteredDataList
									.slice(
										page * rowsPerPage,
										page * rowsPerPage + rowsPerPage
									)
									.map((row) => {
										const {
											id,
											firstName,
											lastName,
											contactNumber,
											gender,
											email
										} = row;

										const isItemSelected =
											selected.indexOf(firstName) !== -1;

										return (
											<TableRow
												key={id}
												tabIndex={-1}
												role="checkbox"
												selected={isItemSelected}
												aria-checked={isItemSelected}
												sx={{ cursor: 'pointer' }}
											>
												<TableCell padding="checkbox">
													<Checkbox
														checked={isItemSelected}
														onClick={() =>
															handleClick(
																firstName
															)
														}
													/>
												</TableCell>
												<TableCell>
													<Typography
														variant="subtitle2"
														noWrap
														color="text.clickable"
														onClick={() =>
															handleSinglePatient(
																id
															)
														}
													>
														{`${firstName} ${lastName}`}
													</Typography>
												</TableCell>
												<TableCell>
													<Typography
														variant="subtitle2"
														noWrap
														color="text.secondary"
													>
														{gender}
													</Typography>
												</TableCell>
												<TableCell>
													<Typography
														variant="subtitle2"
														noWrap
														color="text.secondary"
													>
														{contactNumber}
													</Typography>
												</TableCell>{' '}
												<TableCell>
													<Typography
														variant="subtitle2"
														noWrap
														color="text.secondary"
													>
														{email}
													</Typography>
												</TableCell>
												<TableCell>
													<Button
														onClick={() => {
															setPatientId(id);
															setOpen(true);
														}}
														variant="outlined"
														color="info"
													>
														New Encounter
													</Button>
												</TableCell>
											</TableRow>
										);
									})}
								{emptyRows > 0 && (
									<TableRow
										style={{ height: 53 * emptyRows }}
									>
										<TableCell colSpan={6} />
									</TableRow>
								)}
							</TableBody>

							{isNotFound && (
								<TableBody>
									<TableRow>
										<TableCell align="center" colSpan={6}>
											<Box sx={{ py: 3 }}>
												<SearchNotFound
													searchQuery={filterName}
												/>
											</Box>
										</TableCell>
									</TableRow>
								</TableBody>
							)}
						</Table>
					</TableContainer>
				</Scrollbar>

				<TablePagination
					rowsPerPageOptions={[5, 10, 25]}
					component="div"
					count={dataList.length}
					rowsPerPage={rowsPerPage}
					page={page}
					onPageChange={(event, value) => setPage(value)}
					onRowsPerPageChange={handleChangeRowsPerPage}
				/>
			</Card>
			<NewEncounter
				patientId={patientId}
				isOpen={open}
				onClose={() => setOpen(false)}
			/>
		</Container>
	);
}

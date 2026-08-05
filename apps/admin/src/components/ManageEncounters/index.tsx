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
// components
import {
	useTableActions,
	Scrollbar,
	SearchNotFound,
	HeaderBreadcrumbs,
	ListHead,
	ListToolbar,
	Iconify
} from 'shared-ui';
// sections
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useGetEntities } from '@app/api/entityQueryHooks';
import { TimeFormatter } from 'shared-utils';
import NewEncounter from '@components/ManageEncounters/NewEncounterPopup';

// ----------------------------------------------------------------------

const tableColumns = [
	{ id: 'firstName', label: 'Patient Name', alignRight: false },
	{ id: 'gender', label: 'Gender', alignRight: false },
	{ id: 'phone', label: 'Phone', alignRight: false },
	{ id: 'doctor', label: 'Doctor', alignRight: false },
	{ id: 'encounterTime', label: 'Encounter Date', alignRight: false },
	{ id: '' }
];

export default function Encounters() {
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
	const { filterName, filterValue } = filterValues;
	const [openEncounterModal, setOpenEncounterModal] = useState(false);

	const encounters = useGetEntities('encounter', {})?.data;
	const router = useRouter();

	useEffect(() => {
		if (encounters?.length) {
			setDataList(encounters);
		}
	}, [encounters?.length]);

	const handleFilterByName = (filterNames: string) => {
		setFilterValues({ filterName: 'name', filterValue: filterNames });
	};

	return (
		<Container maxWidth={false}>
			<HeaderBreadcrumbs
				heading="Encounters"
				links={[]}
				actions={[
					<Button
						key={uuidv4()}
						onClick={() => setOpenEncounterModal(true)}
						variant="contained"
						startIcon={<Iconify icon="eva:plus-fill" />}
					>
						New Encounter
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
					searchText="Encounter"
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
											patient,
											doctor,
											encounterTime
										} = row;

										const {
											firstName,
											lastName,
											contactNumber,
											gender
										} = patient;

										const {
											firstName: doctorFirstName,
											lastName: doctorLastName
										} = doctor;

										const isItemSelected =
											selected.indexOf(firstName) !== -1;

										return (
											<TableRow
												key={id}
												tabIndex={-1}
												role="checkbox"
												selected={isItemSelected}
												aria-checked={isItemSelected}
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
												</TableCell>
												<TableCell>
													<Typography
														variant="subtitle2"
														noWrap
														color="text.clickable"
													>
														{`${doctorFirstName} 
																${doctorLastName}`}
													</Typography>
												</TableCell>
												<TableCell>
													<Typography
														variant="subtitle2"
														noWrap
														color="text.secondary"
													>
														{TimeFormatter.fDate(
															encounterTime
														)}
													</Typography>
												</TableCell>
												<TableCell>
													<Button
														onClick={() => {
															router.push(
																`/encounters/triage/${id}`
															);
														}}
														variant="outlined"
														color="info"
													>
														View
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
				<NewEncounter
					isOpen={openEncounterModal}
					onClose={() => setOpenEncounterModal(false)}
				/>
			</Card>
		</Container>
	);
}

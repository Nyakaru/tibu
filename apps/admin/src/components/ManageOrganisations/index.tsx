// @mui
import {
	Box,
	Card,
	Table,
	TableRow,
	TableBody,
	TableCell,
	Container,
	Typography,
	TableContainer,
	TablePagination,
	Button
} from '@mui/material';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
// components
import {
	HeaderBreadcrumbs,
	Iconify,
	Scrollbar,
	SearchNotFound,
	useTableActions,
	MoreMenu,
	ListHead,
	ListToolbar
} from 'shared-ui';
// sections
import { v4 as uuidv4 } from 'uuid';
import { useGetEntities } from '@app/api/entityQueryHooks';
import { fDate } from '@app/utilities/formatTime';

// ----------------------------------------------------------------------

const tableColumns = [
	{ id: 'name', label: 'Name', alignRight: false },
	{ id: 'type', label: 'Organisation Type', alignRight: false },
	{ id: 'description', label: 'Description', alignRight: false },
	{ id: 'email', label: 'Email', alignRight: false },
	{ id: 'createdAt', label: 'Created at', alignRight: false },
	{ id: '', alignRight: true },
	{ id: '', alignRight: true }
];

export default function OrganisationList() {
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

	const handleFilterByName = (filterNames: string) => {
		setFilterValues({ filterName: 'name', filterValue: filterNames });
	};

	const organisations = useGetEntities('organisations', {})?.data;

	const router = useRouter();

	useEffect(() => {
		if (organisations?.length) {
			setDataList(organisations);
		}
	}, [organisations?.length]);

	return (
		<Container maxWidth={false}>
			<HeaderBreadcrumbs
				heading=""
				links={[
					{
						name: 'Organisations',
						href: ''
					},
					{ name: 'Organisations List' }
				]}
				actions={[
					<Button
						key={uuidv4()}
						onClick={() => {
							console.log('export');
						}}
						variant="contained"
						startIcon={<Iconify icon="eva:plus-fill" />}
					>
						Export
					</Button>,
					<Button
						key={uuidv4()}
						onClick={() =>
							router.push('/organisations/add-organisation')
						}
						variant="contained"
						startIcon={<Iconify icon="eva:plus-fill" />}
					>
						Add Organisation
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
					searchText="Organisation"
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
								allowSelect={false}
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
											name,
											email,
											createdAt,
											description,
											type
										} = row;

										const isItemSelected =
											selected.indexOf(name) !== -1;

										return (
											<TableRow
												key={id}
												tabIndex={-1}
												role="checkbox"
												selected={isItemSelected}
												aria-checked={isItemSelected}
											>
												<TableCell>
													<Typography
														variant="subtitle2"
														noWrap
														color="text.secondary"
													>
														{name}
													</Typography>
												</TableCell>
												<TableCell>
													<Typography
														variant="subtitle2"
														noWrap
														color="text.secondary"
													>
														{type}
													</Typography>
												</TableCell>
												<TableCell>
													<Typography
														variant="subtitle2"
														noWrap
														color="text.secondary"
													>
														{description}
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
													<Typography
														variant="subtitle2"
														noWrap
														color="text.secondary"
													>
														{fDate(createdAt)}
													</Typography>
												</TableCell>
												<TableCell>
													<MoreMenu
														productName={name}
														onDelete={() => {
															console.log();
														}}
													/>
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
		</Container>
	);
}

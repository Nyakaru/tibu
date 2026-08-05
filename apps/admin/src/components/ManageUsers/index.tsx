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
// import { fDate } from 'shared-utils';
// hooks
// import useTableActions from '../../hooks/useTableActions';
// components
import {
	useTableActions,
	Scrollbar,
	SearchNotFound,
	HeaderBreadcrumbs,
	MoreMenu,
	ListHead,
	ListToolbar,
	Iconify
} from 'shared-ui';
// sections
import { v4 as uuidv4 } from 'uuid';
import { useGetEntities } from '@app/api/entityQueryHooks';
import { useEffect } from 'react';
import { fDate } from '@app/utilities/formatTime';
import AddUserForm from './AddUser';

// ----------------------------------------------------------------------

const tableColumns = [
	{ id: 'fullName', label: 'Full Name', alignRight: false },
	{ id: 'phone', label: 'Phone', alignRight: false },
	{ id: 'email', label: 'Email', alignRight: false },
	{ id: 'role', label: 'Role', alignRight: false },
	{ id: 'createdAt', label: 'Created at', alignRight: false },
	{ id: '', alignRight: true }
];

export default function UsersList() {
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

	console.log('dataList', dataList);

	const handleFilterByName = (filterNames: string) => {
		setFilterValues({ filterName: 'name', filterValue: filterNames });
	};

	const users = useGetEntities('users', {
		$loadEager: ['permissions']
	})?.data;

	useEffect(() => {
		if (users?.length) {
			setDataList(users);
		}
	}, [users?.length]);

	return (
		<Container maxWidth={false}>
			<HeaderBreadcrumbs
				heading="Users"
				links={[]}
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
					// eslint-disable-next-line react/jsx-key
					<AddUserForm />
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
					searchText="User"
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
											name,
											contactNumber,
											contactPerson,
											email,
											createdAt,
											firstName,
											lastName,
											permissions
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
													<Typography
														variant="subtitle2"
														noWrap
														color="text.secondary"
													>
														{permissions?.[0]?.name}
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

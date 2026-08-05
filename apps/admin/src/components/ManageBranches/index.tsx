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
	useTableActions,
	MoreMenu,
	ListHead,
	ListToolbar,
	Scrollbar,
	SearchNotFound,
	HeaderBreadcrumbs,
	Iconify
} from 'shared-ui';
// sections
import { v4 as uuidv4 } from 'uuid';
import { useGetEntities } from '@app/api/entityQueryHooks';
import { fDate } from '@app/utilities/formatTime';

// ----------------------------------------------------------------------

const tableColumns = [
	{ id: 'name', label: 'Name', alignRight: false },
	{ id: 'branchType', label: 'Branch Type', alignRight: false },
	{ id: 'createdAt', label: 'Created at', alignRight: false },
	{ id: '', alignRight: true },
	{ id: '', alignRight: true }
];

export default function BranchesList() {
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

	const branches = useGetEntities('branches', {})?.data;

	const router = useRouter();

	useEffect(() => {
		if (branches?.length) {
			setDataList(branches);
		}
	}, [branches?.length]);

	return (
		<Container maxWidth={false}>
			<HeaderBreadcrumbs
				heading=""
				links={[
					{
						name: 'Branches',
						href: ''
					},
					{ name: 'Branches List' }
				]}
				actions={[
					<Button
						key={uuidv4()}
						onClick={() => {
							console.log('Export');
						}}
						variant="contained"
						startIcon={<Iconify icon="eva:plus-fill" />}
					>
						Export
					</Button>,
					<Button
						key={uuidv4()}
						onClick={() => router.push('/branches/add-branch')}
						variant="contained"
						startIcon={<Iconify icon="eva:plus-fill" />}
					>
						Add Branch
					</Button>
				]}
			/>

			<Card>
				<ListToolbar
					numSelected={selected.length}
					filterName={filterValue}
					onFilterName={handleFilterByName}
					onDeleteProducts={() => {
						console.log('Delete');
					}}
					searchText="Branch"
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
											createdAt,
											branchType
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
														{branchType}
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

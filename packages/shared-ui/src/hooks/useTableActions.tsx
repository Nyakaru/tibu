import { useState } from 'react';
// @mui
import { useTheme } from '@mui/material/styles';

type TAnonymous = Record<string | number, string>;

function descendingComparator(a: TAnonymous, b: TAnonymous, orderBy: string) {
	if (b[orderBy] < a[orderBy]) {
		return -1;
	}
	if (b[orderBy] > a[orderBy]) {
		return 1;
	}

	return 0;
}

function getComparator(order: string, orderBy: string) {
	return order === 'desc'
		? (a: TAnonymous, b: TAnonymous) => descendingComparator(a, b, orderBy)
		: (a: TAnonymous, b: TAnonymous) =>
				-descendingComparator(a, b, orderBy);
}

function applySortFilter<TModelRead extends { [key: string]: string }>(
	array: TModelRead[],
	comparator: (a: TAnonymous, b: TAnonymous) => number,
	query: { filterName: string; filterValue: string }
) {
	const { filterName, filterValue } = query;
	const stabilizedThis = array.map((el, index) => [el, index] as const);

	stabilizedThis.sort((a, b) => {
		const order = comparator(a[0], b[0]);

		if (order !== 0) return order;

		return a[1] - b[1];
	});

	if (query) {
		return array.filter(
			(item) =>
				item[filterName]
					?.toLowerCase()
					.indexOf(filterValue.toLowerCase()) !== -1
		);
	}

	return stabilizedThis.map((el) => el[0]);
}

export const useTableActions = <
	TModelRead extends { [key: string]: string }
>() => {
	const theme = useTheme();

	const [dataList, setDataList] = useState<TModelRead[]>([]);

	const [page, setPage] = useState(0);

	const [order, setOrder] = useState<'asc' | 'desc'>('asc');

	const [selected, setSelected] = useState<string[]>([]);

	const [filterValues, setFilterValues] = useState<{
		filterName: string;
		filterValue: string;
	}>({
		filterName: '',
		filterValue: '',
	});

	const [rowsPerPage, setRowsPerPage] = useState(10);

	const [orderBy, setOrderBy] = useState('createdAt');

	const handleRequestSort = (property: string) => {
		const isAsc = orderBy === property && order === 'asc';

		setOrder(isAsc ? 'desc' : 'asc');
		setOrderBy(property);
	};

	const handleSelectAllClick = (checked: boolean) => {
		if (checked) {
			const selectedData = dataList.map((n) => n.name);

			setSelected(selectedData);

			return;
		}
		setSelected([]);
	};

	const handleClick = (name: string) => {
		const selectedIndex = selected.indexOf(name);
		let newSelected: string[] = [];

		if (selectedIndex === -1) {
			newSelected = newSelected.concat(selected, name);
		} else if (selectedIndex === 0) {
			newSelected = newSelected.concat(selected.slice(1));
		} else if (selectedIndex === selected.length - 1) {
			newSelected = newSelected.concat(selected.slice(0, -1));
		} else if (selectedIndex > 0) {
			newSelected = newSelected.concat(
				selected.slice(0, selectedIndex),
				selected.slice(selectedIndex + 1)
			);
		}
		setSelected(newSelected);
	};

	const handleChangeRowsPerPage = (event: { target: { value: string } }) => {
		setRowsPerPage(parseInt(event.target.value, 10));
		setPage(0);
	};

	const emptyRows =
		page > 0 ? Math.max(0, (1 + page) * rowsPerPage - dataList.length) : 0;

	const filteredDataList = applySortFilter(
		dataList,
		getComparator(order, orderBy),
		filterValues
	);

	const isNotFound =
		!filteredDataList.length && Boolean(filterValues.filterValue);

	return {
		theme,
		// state
		page,
		order,
		selected,
		filterValues,
		rowsPerPage,
		orderBy,
		dataList,
		// state method
		setOrder,
		setPage,
		setSelected,
		setFilterValues,
		setRowsPerPage,
		setOrderBy,
		setDataList,
		// variables
		emptyRows,
		filteredDataList,
		isNotFound,
		// methods
		handleRequestSort,
		handleClick,
		handleSelectAllClick,
		handleChangeRowsPerPage,
	};
};

// @mui
import { GridPreProcessEditCellProps } from '@mui/x-data-grid';

export const isNumberAndNotEmptyPreProcess = (
	params: GridPreProcessEditCellProps
) => {
	const { props } = params;

	const { value: newValue } = props;
	let hasError = true;

	if (newValue?.length > 0 || (newValue >= 0 && newValue !== null)) {
		const stringToNumber = Number(newValue);

		// eslint-disable-next-line no-restricted-globals
		hasError = isNaN(stringToNumber);
	}

	return { ...props, error: hasError };
};

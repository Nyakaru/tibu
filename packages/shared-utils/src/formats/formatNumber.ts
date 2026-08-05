// eslint-disable-next-line import/no-extraneous-dependencies
import numeral from 'numeral';

// ----------------------------------------------------------------------

export const fCurrency = (number: string | number) => {
	return numeral(number).format(
		Number.isInteger(number) ? '$0,0' : '$0,0.00'
	);
};

export const fPercent = (number: number) => {
	return numeral(number / 100).format('0.0%');
};

export const fNumber = (number: string | number) => {
	return numeral(number).format();
};

export const fShortenNumber = (number: string | number) => {
	return numeral(number).format('0.00a').replace('.00', '');
};

export const fData = (number: string | number) => {
	return numeral(number).format('0.0 b');
};

import { format, getTime, formatDistanceToNow } from 'date-fns';

// ----------------------------------------------------------------------

export const fDate = (date: Date | string | number) => {
	return format(new Date(date), 'dd MMMM yyyy');
};

export const fDateTime = (date: Date | string | number) => {
	return format(new Date(date), 'dd MMM yyyy p');
};

export const fTimestamp = (date: Date | string | number) => {
	return getTime(new Date(date));
};

export const fDateTimeSuffix = (date: Date | string | number) => {
	return format(new Date(date), 'dd/MM/yyyy hh:mm p');
};

export const fToNow = (date: Date | string | number) => {
	return formatDistanceToNow(new Date(date), {
		addSuffix: true,
	});
};

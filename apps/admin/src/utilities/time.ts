import { setHours, setMinutes } from 'date-fns';

export const setTimeInDate = (date: Date, time: string) => {
	const [hours, minutes] = time
		.trim()
		.split(':')
		.map((x) => Number(x));

	return setMinutes(setHours(date, hours), minutes);
};

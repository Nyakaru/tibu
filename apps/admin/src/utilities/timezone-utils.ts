import { zonedTimeToUtc } from 'date-fns-tz';
import { setHours, setMinutes } from 'date-fns';

export const getDateInLocalTimeZone = (date: Date, timeZone: string) =>
	zonedTimeToUtc(date, timeZone);

// Take in the time that a user has indicated and transform it to UTC+0 time
export const toUtcISOString = (usersTimezone: string, date: Date) => {
	const utcDate = zonedTimeToUtc(date, usersTimezone);

	return utcDate.toISOString();
};

export const setTimeInDate = (date: Date, time: string) => {
	const [hours, minutes] = time
		.trim()
		.split(':')
		.map((x) => Number(x));

	return setMinutes(setHours(date, hours), minutes);
};

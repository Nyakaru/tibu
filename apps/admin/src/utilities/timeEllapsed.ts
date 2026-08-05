export const getTimeEllapsed = (createAt: Date, currentTime: Date) => {
	const millisecondsEllapsed = currentTime.getTime() - createAt.getTime();
	const minutesEllapsed = Math.floor(millisecondsEllapsed / 60000);
	const hoursEllapsed = Math.floor(millisecondsEllapsed / 3600000);
	const daysEllapsed = Math.floor(millisecondsEllapsed / 86400000);
	const weeksEllapsed = Math.floor(millisecondsEllapsed / 604800000);
	const monthsEllapsed = Math.floor(millisecondsEllapsed / 2678400000);

	if (minutesEllapsed < 60) {
		if (minutesEllapsed === 1) {
			return `about a min ago.`;
		}

		return `${minutesEllapsed} mins ago.`;
	}

	if (hoursEllapsed < 24) {
		if (hoursEllapsed === 1) {
			return `about an hour ago.`;
		}

		return `${hoursEllapsed} hours ago.`;
	}

	if (daysEllapsed < 7) {
		if (daysEllapsed === 1) {
			return `a day ago.`;
		}

		return `${daysEllapsed} days ago.`;
	}

	if (weeksEllapsed < 4) {
		if (weeksEllapsed) {
			return `a week ago.`;
		}

		return `${weeksEllapsed} weeks ago.`;
	}

	if (monthsEllapsed < 12) {
		if (monthsEllapsed === 1) {
			return `a month ago.`;
		}

		return `${monthsEllapsed} months ago.`;
	}

	return `more than a year ago.`;
};

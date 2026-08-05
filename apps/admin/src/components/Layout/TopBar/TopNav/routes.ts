export const advisorPrefix = '/advisor';

export const routes = [
	{
		name: 'Projects',
		url: '/projects/'
	},
	{
		name: 'Clients',
		url: '/clients'
	},
	{
		name: 'Proposals',
		url: '/proposals'
	},
	{
		name: 'Generate IP',
		url: '/generate-ip-client-selection'
	},
	{
		name: 'More',
		subroutes: [
			{
				name: 'Overview',
				url: '/overview'
			},
			{
				name: 'Properties',
				url: '/properties/'
			},
			{
				name: 'Site visits',
				url: '/site-visits'
			},
			{
				name: 'Installation visits',
				url: '/installation-visits'
			},
			{
				name: 'Installers',
				url: '/installers'
			},
			{
				name: 'Sample-EP',
				url: '/sample-ep'
			}
		]
	}
];

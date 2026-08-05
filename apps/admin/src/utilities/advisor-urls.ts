export const ADVISOR_BASE_URL = '/advisor';
export const EPC_BASE_URL = '/installer';
export const ADMIN_BASE_URL = '/admin';

// Projects
export const projectsUrl = `${ADVISOR_BASE_URL}/projects`;
export const epcProjectsUrl = `${EPC_BASE_URL}/projects`;

export const getProjectUrl = (
	projectId: string,
	loggedInRole: 'epcAdmin' | 'advisor' | 'super'
) =>
	`${
		loggedInRole === 'epcAdmin' ? epcProjectsUrl : projectsUrl
	}/${projectId}`;

export const getClientProjectsUrl = (
	clientId: string,
	loggedInRole: 'epcAdmin' | 'advisor' | 'super'
) =>
	`${
		loggedInRole === 'epcAdmin' ? epcProjectsUrl : projectsUrl
	}?clientId=${clientId}`;

// Clients
export const clientsUrl = `${ADVISOR_BASE_URL}/clients`;
export const superClientsUrl = `${ADMIN_BASE_URL}/clients`;

export const getClientUrl = (clientId: string) => `${clientsUrl}/${clientId}`;

// Properties
export const propertiesUrl = `${ADVISOR_BASE_URL}/properties`;

export const getPropertyUrl = (propertyId: string) =>
	`${propertiesUrl}/${propertyId}`;

// Proposals
export const proposalsUrl = `${ADVISOR_BASE_URL}/proposals`;
export const epcProposalsUrl = `${EPC_BASE_URL}/proposals`;

export const getProposalUrl = (proposalId: string) =>
	`${proposalsUrl}/${proposalId}`;

export const getEditProposalUrl = (proposalId: string) =>
	`${ADVISOR_BASE_URL}/edit-engineering-solar-proposal/${proposalId}`;

export const getAddEngineeringProposalUrl = (projectId: string) =>
	`${ADVISOR_BASE_URL}/engineering-proposal/${projectId}`;

export const getClientProposalsUrl = (
	clientId: string,
	loggedInRole: 'epcAdmin' | 'advisor'
) =>
	`${
		loggedInRole === 'epcAdmin' ? epcProposalsUrl : proposalsUrl
	}?clientId=${clientId}`;

export const getProjectProposalsUrl = (projectId: string) =>
	`${proposalsUrl}?projectId=${projectId}`;

export const getGenerateClientIPUrl = (
	clientId: string,
	loggedInRole: 'epcAdmin' | 'advisor' | 'super',
	organisationId?: string | null | undefined
) =>
	`${
		loggedInRole === 'epcAdmin'
			? `${EPC_BASE_URL}/generate-ip/?clientId=${clientId}&installerId=${organisationId}`
			: `${ADVISOR_BASE_URL}/generate-ip/?clientId=${clientId}`
	}`;

// Add Engineering Proposal
export const getAddEPUrl = (projectId: string) =>
	`/engineering-proposal/${projectId}`;

export const getEditEPUrl = (projectId: string, epId: string) =>
	`/engineering-proposal/${projectId}/${epId}?steps=pricing`;

export const getAddEPStepUrl = (
	projectId: string,
	proposalId: string,
	step: string
) => {
	if (proposalId) {
		return `${getAddEPUrl(projectId)}/${proposalId}?step=${step}`;
	}

	return `${getAddEPUrl(projectId)}?step=${step}`;
};

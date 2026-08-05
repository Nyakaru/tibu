// general constants
export * from './bodySystems';
export * from './examinationSystemCategories';
export * from './regions';
export * from './icons';
export * from './countries';
export const genderOptions = ['Male', 'Female', 'Others'];
export const relationshipOptions = [
	'Mother',
	'Father',
	'Brother',
	'Sister',
	'Others',
];

export const patientStatusOptions = [
	'Stable',
	'Unstable',
	'Critical',
	'Improving',
	'Worsening',
	'Resolved',
	'Chronic',
];

export const encounterOptions = [
	'Consultation',
	'Investigation',
	'Family Planning',
	'ANC',
	'PNC',
	'Immunization',
	'Virtual Consultation',
	'Pharmacy',
	'Dental',
	'Eye Clinic',
];

export const organisationTypes = ['Hospital', 'Clinic', 'Default'];

// general examination constants
export const pallorOptions = ['None', 'Mild', 'Moderate', 'Severe'];
export const jaundiceOptions = ['None', 'Mild', 'Moderate', 'Severe'];
export const cyanosisOptions = ['None', 'Peripheral', 'Central'];
export const oedemaOptions = [
	'No Oedema',
	'Pedal',
	'Ankle',
	'Up To Knee',
	'Facial',
];
export const pittingOedemaOptions = ['Pitting', 'Non-Pitting'];

// neurological examination constants
export const neurologicalEyeOpeningOptions = [
	'Opens eyes spontaneously',
	'Opens eyes to speech',
	'Opens eyes to pain',
	'Does not open eyes',
];
export const neurologicalVerbalResponseOptions = [
	'Oriented',
	'Confused',
	'Inappropriate Words',
	'Incomprehensible Sounds',
	'No Verbal Response',
];
export const neurologicalMotorResponseOptions = [
	'Obeys Commands',
	'Localizes Pain',
	'Withdraws to Pain',
	'Abnormal Flexion',
	'Extensor Response',
	'No Motor Response',
];

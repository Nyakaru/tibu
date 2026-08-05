import { Icons } from './icons';

export const EXAMINATION_SYSTEMS_CATEGORIES = [
	'General',
	'Head and Eyes',
	'Ears, Nose, Mouth, Throat',
	'Neck',
	'Cardiovascular',
	'Respiratory',
	'Abdominal',
	'Neurological',
	'Examination Findings',
	'Musculoskeletal',
	'Skin and Extremities',
];

export type TExaminationSystemCategories =
	(typeof EXAMINATION_SYSTEMS_CATEGORIES)[number];

export const EXAMINATION_SYSTEMS_CATEGORIES_ICONS: Record<
	TExaminationSystemCategories,
	string
> = {
	General: Icons.IntegumentarySystem,
	'Head and Eyes': Icons.IntegumentarySystem,
	'Ears, Nose, Mouth, Throat': Icons.IntegumentarySystem,
	Neck: Icons.IntegumentarySystem,
	Cardiovascular: Icons.CurculatorySystem,
	Respiratory: Icons.RepiratorySystem,
	Abdominal: 'Abdominal',
	Neurological: Icons.NervousSystem,
	Musculoskeletal: Icons.MuscularSystem,
	'Skin and Extremities': Icons.IntegumentarySystem,
};

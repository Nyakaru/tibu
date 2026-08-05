import { Icons } from './icons';

export const BODY_SYSTEMS = [
	'Circulatory System',
	'Respiratory System',
	'Digestive System',
	'Nervous System',
	'Endocrine System',
	'Muscular System',
	'Skeletal System',
	'Integumentary System',
	'Immune System',
	'Urinary System',
	'Male Reproductive System',
	'Female Reproductive System',
	'Other',
];

export const BODY_SYSTEMS_ICONS: Record<TBodySystems, string> = {
	'Circulatory System': Icons.CurculatorySystem,
	'Respiratory System': Icons.RepiratorySystem,
	'Digestive System': Icons.DigestiveSystem,
	'Nervous System': Icons.NervousSystem,
	'Endocrine System': Icons.EndocrineSystem,
	'Muscular System': Icons.MuscularSystem,
	'Skeletal System': Icons.SkeletalSystem,
	'Integumentary System': Icons.IntegumentarySystem,
	'Immune System': Icons.ImmuneSystem,
	'Urinary System': Icons.UrinarySystem,
	'Male Reproductive System': Icons.MuscularSystem,
	'Female Reproductive System': Icons.FemaleReproductiveSystem,
	Other: Icons.Others,
};

export const BODY_SYSTEMS_ICONS_SIZE: Record<TBodySystems, number> = {
	'Respiratory System': 50,
	'Digestive System': 50,
	'Skeletal System': 50,
	'Urinary System': 50,
	'Imune System': 50,
};

export type TBodySystems = (typeof BODY_SYSTEMS)[number];

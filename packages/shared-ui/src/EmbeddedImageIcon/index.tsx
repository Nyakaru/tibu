export interface EmbeddedImageIconProps {
	image: string;
	ySize?: number;
	xSize?: number;
	alt?: string;
}

export const EmbeddedIMageIcon = ({
	image,
	ySize,
	xSize,
	alt,
}: EmbeddedImageIconProps) => {
	return (
		<img
			src={image}
			height={`${ySize || 30}px`}
			width={`${xSize || 30}px`}
			alt={alt}
		/>
	);
};

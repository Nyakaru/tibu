// @mui
import { Box, BoxProps, styled } from '@mui/material';

export interface ImageIconProps extends BoxProps {
	imageIcon: string;
}

export const ImageIcon = styled(Box)(({ imageIcon }: ImageIconProps) => ({
	backgroundImage: `url(${imageIcon})`,
	backgroundSize: 'cover',
	backgroundRepeat: 'no-repeat',
	backgroundPosition: 'center',
}));

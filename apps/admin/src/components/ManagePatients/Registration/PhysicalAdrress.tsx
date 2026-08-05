import React from 'react';
import { Grid, Stack, styled } from '@mui/material';
import { InputController as CustomInput } from 'shared-ui';
import { REGIONS } from 'shared-utils/src/constants';
import SubTitle from './component/SubTitle';

interface Props {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	control: any;
	watch: any;
}

const classes = {
	inputStyle: 'input-style'
};

const RootStyle = styled('div')(({ theme }) => ({
	[`& .${classes.inputStyle}`]: {
		marginBottom: 20
	}
}));

const PhysicalAddress = ({ control, watch }: Props) => {
	const selectedCounty = watch('county');

	const subcounties =
		REGIONS.find((item) => item.name === selectedCounty)?.sub_counties ||
		[];

	return (
		<RootStyle>
			<Stack spacing={4}>
				<SubTitle label="Physical Address" />
				<Stack className="test-class">
					<Grid spacing={2} container>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								label="County"
								name="county"
								placeholder="County"
								value={selectedCounty}
								control={control}
								menuItems={REGIONS.map((item) => ({
									label: item.name,
									value: item.name
								}))}
							/>
						</Grid>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								label="Sub County"
								name="subCounty"
								placeholder="Sub County"
								control={control}
								menuItems={subcounties.map((subCounty) => ({
									label: subCounty,
									value: subCounty
								}))}
							/>
						</Grid>
					</Grid>
					<Grid marginBottom={2} container>
						<Grid item xs={12}>
							<CustomInput
								className={classes.inputStyle}
								label="Residence Area"
								name="residenceArea"
								placeholder="Residence Area"
								control={control} // Corrected prop name
							/>
						</Grid>
					</Grid>
				</Stack>
			</Stack>
		</RootStyle>
	);
};

export default PhysicalAddress;

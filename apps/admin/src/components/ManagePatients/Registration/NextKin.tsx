import React from 'react';
import { Grid, Stack, styled } from '@mui/material';
import {
	InputController as CustomInput,
	PhoneInputController as CustomPhoneInput
} from 'shared-ui';
import { GeneralConstants } from 'shared-utils';
import SubTitle from './component/SubTitle';

interface Props {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	control: any;
}

const classes = {
	inputStyle: 'input-style'
};

const RootStyle = styled('div')(({ theme }) => ({
	[`& .${classes.inputStyle}`]: {
		marginBottom: 20
	}
}));

const NextKin = ({ control }: Props) => {
	return (
		<RootStyle>
			<Stack spacing={4}>
				<SubTitle label="Next of kin" />
				<Stack className="test-class">
					<Grid spacing={2} container>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								placeholder="First name"
								label="First name"
								name="kinFirstName"
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								label="Last name"
								name="kinLastName"
								placeholder="Last name"
								control={control}
							/>
						</Grid>
					</Grid>
					<Grid spacing={2} container>
						<Grid item xs={12} md={6}>
							<CustomPhoneInput
								className={classes.inputStyle}
								name="kinContactNumber"
								label="Phone number"
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								placeholder="Relationship"
								label="Relationship"
								name="kinRelationShip"
								control={control}
								menuItems={GeneralConstants.relationshipOptions.map(
									(item) => ({
										label: item,
										value: item
									})
								)}
							/>
						</Grid>
					</Grid>
				</Stack>
			</Stack>
		</RootStyle>
	);
};

export default NextKin;

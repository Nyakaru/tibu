import React from 'react';
import { Grid, Stack, styled } from '@mui/material';
import {
	InputController as CustomInput,
	PhoneInputController as CustomPhoneInput,
	DateInputController as CustomDatePicker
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

const PersonaDetails = ({ control }: Props) => {
	return (
		<RootStyle>
			<Stack spacing={4}>
				<SubTitle label="Personal Details" />
				<Stack className="test-class">
					<Grid spacing={2} container>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								placeholder="First name"
								label="First name"
								name="firstName"
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								label="Middle name"
								name="middleName"
								placeholder="Middle name"
								control={control}
							/>
						</Grid>
					</Grid>
					<Grid spacing={2} container>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								label="Last Name"
								name="lastName"
								placeholder="Last name"
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								placeholder="Gender"
								label="Gender"
								name="gender"
								control={control}
								menuItems={GeneralConstants.genderOptions.map(
									(item) => ({
										label: item,
										value: item
									})
								)}
							/>
						</Grid>
					</Grid>
					<Grid marginBottom={2} container>
						<Grid item xs={12}>
							<CustomDatePicker
								name="dob"
								maxDate={new Date()}
								label="DOB"
								control={control}
								views={['year', 'month', 'day']}
							/>
						</Grid>
					</Grid>

					<Grid spacing={2} container>
						<Grid item xs={12} md={6}>
							<CustomPhoneInput
								className={classes.inputStyle}
								name="contactNumber"
								label="Phone number"
								control={control}
							/>
						</Grid>
						<Grid item xs={12} md={6}>
							<CustomInput
								className={classes.inputStyle}
								label="Email"
								placeholder="example@domain.com"
								name="email"
								type="email"
								control={control}
							/>
						</Grid>
					</Grid>
				</Stack>
			</Stack>
		</RootStyle>
	);
};

export default PersonaDetails;

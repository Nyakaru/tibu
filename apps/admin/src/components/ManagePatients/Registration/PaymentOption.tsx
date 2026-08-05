import React, { useState } from 'react';
import { Grid, Paper, Stack, styled } from '@mui/material';
import {
	InputController as CustomInput,
	PhoneInputController as CustomPhoneInput
} from 'shared-ui';
import SubTitle from './component/SubTitle';

interface Props {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	control: any;
}

const classes = {
	inputStyle: 'input-style',
	activeTab: 'active-tab',
	inactiveTab: 'inactive-tab'
};

const RootStyle = styled(Stack)(({ theme }) => ({
	marginTop: 20,
	[`& .${classes.inputStyle}`]: {
		marginBottom: 20
	},
	[`& .${classes.activeTab}`]: {
		backgroundColor: theme.palette.primary.main,
		marginBottom: 20,
		flexGrow: 1,
		color: theme.palette.common.white
	},
	[`& .${classes.inactiveTab}`]: {
		flexGrow: 1,
		cursor: 'pointer'
	}
}));

const TabItem = styled(Paper)(({ theme }) => ({
	...theme.typography.body2,
	textAlign: 'center',
	color: theme.palette.text.secondary,
	height: 60,
	lineHeight: '60px'
}));

const NhifOption = ({ control }: Props) => {
	return (
		<Stack spacing={4}>
			<SubTitle label="NHIF Details" />
			<Stack className="test-class">
				<Grid spacing={2} container>
					<Grid item xs={12}>
						<CustomInput
							className={classes.inputStyle}
							placeholder="NHIF Number"
							label="NHIF Number"
							name="nhifNumber"
							control={control}
						/>
					</Grid>
				</Grid>
			</Stack>
		</Stack>
	);
};

const InsuranceOption = ({ control }: Props) => {
	return (
		<Stack spacing={4}>
			<SubTitle label="Insurance Details" />
			<Stack className="test-class">
				<Grid spacing={2} container>
					<Grid item xs={12}>
						<CustomInput
							className={classes.inputStyle}
							placeholder="Insurance Provider"
							label="Insurance Provider"
							name="insuranceProvider"
							control={control}
						/>
					</Grid>
				</Grid>
				<Grid spacing={2} container>
					<Grid item xs={12}>
						<CustomInput
							className={classes.inputStyle}
							placeholder="Insurance Number"
							name="insuranceNumber"
							label="Insurance Number"
							control={control}
						/>
					</Grid>
				</Grid>
			</Stack>
		</Stack>
	);
};

const CashOption = ({ control }: Props) => {
	return (
		<Stack spacing={4}>
			<SubTitle label="Cash Details" />
			<Stack>
				<Grid spacing={2} container>
					<Grid item xs={12}>
						<CustomInput
							className={classes.inputStyle}
							placeholder="Amount"
							label="Amount"
							name="amount"
							control={control}
						/>
					</Grid>
				</Grid>
			</Stack>
		</Stack>
	);
};

const MpesaOption = ({ control }: Props) => {
	return (
		<Stack spacing={4}>
			<SubTitle label="Mpesa Details" />
			<Stack className="test-class">
				<Grid spacing={2} container>
					<Grid item xs={12}>
						<CustomInput
							className={classes.inputStyle}
							placeholder="Mpesa Number"
							label="Mpesa Number"
							name="mpesaNumber"
							control={control}
						/>
					</Grid>
				</Grid>
			</Stack>
		</Stack>
	);
};

const PaymentOption = ({ control }: Props) => {
	const [activeTab, setActiveTab] = useState(0);

	const handleTabChange = (newValue: number) => {
		setActiveTab(newValue);
	};

	const renderTab = () => {
		switch (activeTab) {
			case 0:
				return <NhifOption control={control} />;
			case 1:
				return <InsuranceOption control={control} />;
			case 2:
				return <CashOption control={control} />;
			case 3:
				return <MpesaOption control={control} />;
			default:
		}
	};

	return (
		<RootStyle spacing={2}>
			<Stack direction="row" spacing={4}>
				<TabItem
					onClick={() => handleTabChange(0)}
					className={
						activeTab === 0
							? classes.activeTab
							: classes.inactiveTab
					}
					elevation={6}
				>
					NHIF
				</TabItem>
				<TabItem
					className={
						activeTab === 1
							? classes.activeTab
							: classes.inactiveTab
					}
					onClick={() => handleTabChange(1)}
					elevation={6}
				>
					Insurance
				</TabItem>
				<TabItem
					className={
						activeTab === 2
							? classes.activeTab
							: classes.inactiveTab
					}
					onClick={() => handleTabChange(2)}
					elevation={6}
				>
					Cash
				</TabItem>
				<TabItem
					className={
						activeTab === 3
							? classes.activeTab
							: classes.inactiveTab
					}
					onClick={() => handleTabChange(3)}
					elevation={6}
				>
					MPESA
				</TabItem>
			</Stack>
			<>{renderTab()}</>
		</RootStyle>
	);
};

export default PaymentOption;

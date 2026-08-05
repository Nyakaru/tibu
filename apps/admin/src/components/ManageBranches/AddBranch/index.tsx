import React from 'react';
import {
	Box,
	Button,
	Container,
	FormControl,
	FormLabel,
	Grid,
	Paper,
	styled
} from '@mui/material';
import swal from 'sweetalert';
import {
	InputController as CustomInput,
	PhoneInputController as CustomPhoneInput,
	HeaderBreadcrumbs
} from 'shared-ui';
import { BranchTypes, PermissionTypes } from 'shared-utils';
import { useForm } from 'react-hook-form';
import { useCreateEntity, useGetEntities } from '@app/api/entityQueryHooks';
import { useRouter } from 'next/router';
import { useStore } from '@logic/store';

interface IFormValues {
	name: string;
	organisationEmail: string;
	firstName: string;
	lastName: string;
	contactNumber: string;
	branchType: BranchTypes.TBranchTypes;
	description: string;
	adminEmail: string;
}

const classes = {
	inputStyle: 'input-style',
	formControl: 'form-control'
};

const RootStyle = styled(Paper)(({ theme }) => ({
	padding: theme.spacing(3),
	[`& .${classes.inputStyle}`]: {
		marginBottom: 20
	},
	[`& .${classes.formControl}`]: {
		border: '1px solid #e1e5e9',
		borderRadius: 5,
		padding: theme.spacing(2),
		width: '100%'
	}
}));

const AddBranch = () => {
	const {
		handleSubmit,
		control,
		reset,
		formState: { errors },
		trigger
	} = useForm<IFormValues>({});

	const router = useRouter();
	const { organisationId } = useStore((state) => state);

	const { handleCreateEntity: createBranch } = useCreateEntity<
		BranchTypes.IBranchRead,
		BranchTypes.IBranchWrite
	>('branches');
	const { handleCreateEntity: createUser } = useCreateEntity('users');
	const permissions =
		useGetEntities<PermissionTypes.IPermissionRead>('permissions')?.data;
	const adminPermissions = permissions?.find(
		(permission) => permission.permission === 'isAdmin'
	);

	const onSubmit = (data: IFormValues) => {
		createBranch(
			{
				name: data.name,
				branchType: data.branchType,
				branchOwnerId: Number(organisationId)
			},
			{
				onSuccess(organisation) {
					createUser(
						{
							firstName: data.firstName,
							lastName: data.lastName,
							contactNumber: data.contactNumber,
							email: data.adminEmail,
							permissionIds: [adminPermissions?.id],
							myOrganisationId: organisation.id
						},
						{
							onSuccess() {
								swal({
									title: 'Success!',
									text: 'Branch added successfully!',
									icon: 'success',
									buttons: ['Cancel', 'Ok']
								});
							},
							onError() {
								swal({
									title: 'Error!',
									text: 'Branch Admin could not be created!',
									icon: 'error',
									buttons: ['Cancel', 'Ok']
								});
							}
						}
					);
				},
				onError() {
					swal({
						title: 'Error!',
						text: 'Branch could not be created!',
						icon: 'error',
						buttons: ['Cancel', 'Ok']
					});
				}
			}
		);
	};

	return (
		<Container maxWidth={false}>
			<HeaderBreadcrumbs
				heading=""
				links={[
					{
						name: 'Branches',
						href: ''
					},
					{ name: 'Add branch' }
				]}
			/>
			<RootStyle>
				<Grid spacing={8} container>
					<Grid item xs={12} md={6}>
						<FormControl
							className={classes.formControl}
							component="fieldset"
						>
							<FormLabel component="legend">
								Branch Details
							</FormLabel>
							<Grid spacing={2} container>
								<Grid item xs={12}>
									<CustomInput
										className={classes.inputStyle}
										label="Branch Name"
										name="name"
										placeholder="Branch Name"
										control={control}
									/>
								</Grid>
								<Grid item xs={12}>
									<CustomInput
										className={classes.inputStyle}
										placeholder="Branch Type"
										label="Branch Type"
										name="branchType"
										control={control}
										menuItems={BranchTypes.BRANCH_TYPES.map(
											(item) => ({
												label: item,
												value: item
											})
										)}
									/>
								</Grid>
								<Grid item xs={12}>
									<CustomInput
										className={classes.inputStyle}
										label="Description"
										name="description"
										placeholder="Description"
										control={control}
										rows={2}
										multiline
									/>
								</Grid>
							</Grid>
						</FormControl>
					</Grid>
					<Grid item xs={12} md={6}>
						<FormControl
							className={classes.formControl}
							component="fieldset"
						>
							<FormLabel component="legend">
								Branch Admin
							</FormLabel>
							<Grid spacing={2} container>
								<Grid item xs={12}>
									<CustomInput
										className={classes.inputStyle}
										label="First Name"
										name="firstName"
										placeholder="First Name"
										control={control}
									/>
								</Grid>
								<Grid item xs={12}>
									<CustomInput
										className={classes.inputStyle}
										label="Last Name"
										name="lastName"
										placeholder="Last Name"
										control={control}
									/>
								</Grid>
								<Grid item xs={12}>
									<CustomInput
										className={classes.inputStyle}
										label="Email"
										name="adminEmail"
										placeholder="Email"
										control={control}
									/>
								</Grid>
								<Grid item xs={12}>
									<CustomPhoneInput
										className={classes.inputStyle}
										label="Phone Number"
										name="contactNumber"
										placeholder="Phone Number"
										control={control}
									/>
								</Grid>
							</Grid>
						</FormControl>
					</Grid>
					<Grid item xs={12}>
						<Box display="flex" justifyContent="flex-end">
							<Button
								variant="contained"
								type="submit"
								onClick={handleSubmit(onSubmit)}
							>
								Save
							</Button>
						</Box>
					</Grid>
				</Grid>
			</RootStyle>
		</Container>
	);
};

export default AddBranch;

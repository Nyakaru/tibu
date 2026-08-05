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
import {
	GeneralConstants,
	OrganisationTypes,
	PermissionTypes
} from 'shared-utils';
import { useForm } from 'react-hook-form';
import { useCreateEntity, useGetEntities } from '@app/api/entityQueryHooks';
import { useRouter } from 'next/router';

interface IFormValues {
	name: string;
	organisationEmail: string;
	firstName: string;
	lastName: string;
	contactNumber: string;
	type: string;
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

const AddOrganisation = () => {
	const {
		handleSubmit,
		control,
		reset,
		formState: { errors },
		trigger
	} = useForm<IFormValues>({});

	const router = useRouter();
	const { query } = router;

	const { handleCreateEntity: createOrganisation } = useCreateEntity<
		OrganisationTypes.IOrganisationRead,
		OrganisationTypes.IOrganisationWrite
	>('organisations');
	const { handleCreateEntity: createUser } = useCreateEntity('users');
	const permissions =
		useGetEntities<PermissionTypes.IPermissionRead>('permissions')?.data;
	const adminPermissions = permissions?.find(
		(permission) => permission.permission === 'isAdmin'
	);

	const onSubmit = (data: IFormValues) => {
		createOrganisation(
			{
				name: data.name,
				email: data.organisationEmail,
				type: data.type,
				description: data.description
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
									text: 'Organisation added successfully!',
									icon: 'success',
									buttons: ['Cancel', 'Ok']
								});
							},
							onError() {
								swal({
									title: 'Error!',
									text: 'Organisation Admin could not be created!',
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
						text: 'Organisation could not be created!',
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
						name: 'Organisations',
						href: ''
					},
					{ name: 'Add Organisation' }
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
								Organisation Details
							</FormLabel>
							<Grid spacing={2} container>
								<Grid item xs={12}>
									<CustomInput
										className={classes.inputStyle}
										label="Organisation Name"
										name="name"
										placeholder="Organisation Name"
										control={control}
									/>
								</Grid>
								<Grid item xs={12}>
									<CustomInput
										className={classes.inputStyle}
										label="Organisation Email"
										name="organisationEmail"
										placeholder="Organisation Email"
										control={control}
									/>
								</Grid>
								<Grid item xs={12}>
									<CustomInput
										className={classes.inputStyle}
										placeholder="Organisation Type"
										label="Organisation Type"
										name="type"
										control={control}
										menuItems={GeneralConstants.organisationTypes.map(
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
								Organisation Admin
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

export default AddOrganisation;

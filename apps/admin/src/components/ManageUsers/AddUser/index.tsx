import React from 'react';
// @mui
import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	FormGroup,
	Typography,
	styled,
	FormControlLabel,
	Checkbox
} from '@mui/material';
// @form
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
// @icons
import { Close as CloseIcon, Add } from '@mui/icons-material';
// @components
import { PhoneInputController } from 'shared-ui';
import { InputController } from 'shared-ui';
import { useCreateEntity, useGetEntities } from '@app/api/entityQueryHooks';
import { PermissionTypes } from 'shared-utils';
import { useStore } from '@logic/store';

interface IFormValues {
	email: string;
	firstName: string;
	lastName: string;
	contactNumber: string;
	permissionIds: string[];
}

interface ICheckBoxState {
	[id: string]: boolean;
}

const validationSchema = Yup.object().shape({
	firstName: Yup.string().label('First Name').required(),
	lastName: Yup.string().required().label('Last Name'),
	email: Yup.string().email().lowercase().required().label('Email address'),
	contactNumber: Yup.string().label('Contact number').required()
});

const PREFIX = 'add-user';
const classes = {
	closeButton: `${PREFIX}-closeButton`,
	dialogTitle: `${PREFIX}-dialogTitle`,
	dialogActions: `${PREFIX}-dialogActions`
};

const StyledPhoneInput = styled(React.Fragment)(({ theme }) => ({
	[`& .${classes.closeButton}`]: {
		position: 'absolute',
		right: '10px',
		top: '10px'
	},
	[`& .${classes.dialogActions}`]: {
		borderTop: 'solid 1.3px rgba(0,0,0,0.25)'
	},
	[`& .${classes.dialogTitle}`]: {
		backgroundColor: theme.palette.secondary.main,
		color: 'white'
	}
}));

const AddUserForm = () => {
	const [open, setOpen] = React.useState(false);
	const { organisationId, branchId } = useStore((state) => state);

	const {
		handleSubmit,
		formState: { errors },
		control,
		reset
	} = useForm<IFormValues>({
		resolver: yupResolver(validationSchema)
	});

	const [checkboxState, setState] = React.useState<ICheckBoxState>({});

	const permissions =
		useGetEntities<PermissionTypes.IPermissionRead>('permissions')?.data;

	const { handleCreateEntity: createUser } = useCreateEntity('users');

	const handleClickOpen = () => {
		setOpen(true);
	};

	const handleClose = () => {
		setOpen(false);
		reset();
	};

	const handleChange =
		(id: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
			const newState = { ...checkboxState, [id]: event.target.checked };

			setState(newState);
		};

	const addUser = async (payload: IFormValues) => {
		const permissionIds = Object.entries(checkboxState)
			.filter(([, checked]) => {
				return checked === true;
			})
			.map((n) => String(n[0]));

		createUser(
			{
				...payload,
				permissionIds,
				myOrganisationId: organisationId,
				myBranchId: Number(branchId)
			},
			{
				onSuccess(data, variables, context) {
					handleClose();
				}
			}
		);
	};

	const permissionsChecks = (
		<FormGroup row>
			{permissions
				?.sort((a, b) => a.risk - b.risk)
				.map((n) => (
					<FormControlLabel
						key={n.id}
						control={
							<Checkbox
								checked={checkboxState[n.id]}
								onChange={handleChange(n.id)}
								value={n.id}
							/>
						}
						label={n.name}
					/>
				))}
		</FormGroup>
	);

	return (
		<StyledPhoneInput>
			<Button
				onClick={handleClickOpen}
				variant="contained"
				color="primary"
				size="small"
			>
				Add user
			</Button>
			<Dialog fullWidth maxWidth="sm" open={open} onClose={handleClose}>
				<DialogTitle className={classes.dialogTitle}>
					<b>Add User</b>
					<IconButton
						aria-label="close"
						onClick={handleClose}
						className={classes.closeButton}
						size="large"
					>
						<CloseIcon />
					</IconButton>
				</DialogTitle>
				<DialogContent>
					<form>
						<InputController
							name="firstName"
							margin="normal"
							control={control}
							placeholder="First Name"
						/>

						<InputController
							name="lastName"
							margin="normal"
							control={control}
							placeholder="Last Name"
						/>

						<InputController
							type="email"
							name="email"
							margin="normal"
							control={control}
							placeholder="Email"
						/>

						<PhoneInputController
							name="contactNumber"
							label="Mobile number"
							control={control}
							error={errors.contactNumber}
						/>
						<br />
						<Typography sx={{ marginTop: '10px' }}>
							<b>User Permissions</b>
						</Typography>
						{permissionsChecks}
					</form>
				</DialogContent>
				<DialogActions className={classes.dialogActions}>
					<Button color="inherit" onClick={handleClose}>
						Close
					</Button>
					<Button color="inherit" onClick={handleSubmit(addUser)}>
						Save
					</Button>
				</DialogActions>
			</Dialog>
		</StyledPhoneInput>
	);
};

export default AddUserForm;

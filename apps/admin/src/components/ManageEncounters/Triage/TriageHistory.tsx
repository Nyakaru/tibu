import React, { useState } from 'react';
import { useGetEntities } from '@app/api/entityQueryHooks';
import {
	TableContainer,
	Table,
	TableBody,
	TableRow,
	TableCell,
	Typography,
	Box,
	Grid,
	styled
} from '@mui/material';
import { v4 as uuid } from 'uuid';
import { ListHead, SearchNotFound, useTableActions } from 'shared-ui';
import { TriageTypes, TimeFormatter } from 'shared-utils';
// for the accordions
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const tableColumns = [
	{ id: 'patientStatus', label: 'Patient Status', alignRight: false },
	{ id: 'heartRate', label: 'Heart rate', alignRight: false },
	{ id: 'bloodPressure', label: 'Blood Pressure', alignRight: false },
	{ id: 'bloodOxygenation', label: 'Blood Oxygenation', alignRight: false },
	{ id: 'createdAt', label: 'Encounter Date', alignRight: false }
];
const classes = {
	tableWrapper: 'table-wrapper',
	leftSpace: 'left-space',
	typo: 'typo',
	bottomSpace: 'bottom-space',
	notFoundBox: 'not-found-box',
	leftOne: 'left-one',
	leftTwo: 'left-two',
	leftThree: 'left-three',
	leftFour: 'left-four',
	accordionStyle: 'accordion-style'
};
const RootStyle = styled('div')(({ theme }) => ({
	[`&.${classes.tableWrapper}`]: {
		minWidth: 800,
		maxHeight: '75vh', // Adjust the maximum height as needed
		overflowY: 'auto'
	},
	[`&.${classes.leftSpace}`]: {
		marginLeft: '10px'
	},
	[`&.${classes.typo}`]: {
		paddingBottom: '5px',
		marginBottom: '50px'
	},
	[`&.${classes.bottomSpace}`]: {
		marginBottom: '10px'
	},
	[`&.${classes.notFoundBox}`]: {
		py: 3
	},
	[`&.${classes.leftOne}`]: {
		marginLeft: '50%'
	},
	[`&.${classes.leftTwo}`]: {
		// marginLeft: '20%'
	},
	[`&.${classes.leftThree}`]: {
		marginLeft: '8%'
	},
	[`& .${classes.accordionStyle}`]: {
		backgroundColor: theme.palette.grey[200]
	},
	[`&.${classes.leftFour}`]: {
		// marginLeft: '45%'
	}
}));
const TriageHistory = ({ encounterId }: { encounterId: string }) => {
	// to handle either open or closed state of the accordion
	const [expanded, setExpanded] = useState<number | false>(false);

	const handleChange =
		(panel: number) =>
		(event: React.SyntheticEvent, isExpanded: boolean) => {
			setExpanded(isExpanded ? panel : false);
		};
	const {
		page,
		selected,
		rowsPerPage,
		emptyRows,
		filteredDataList,
		isNotFound
	} = useTableActions<any>();

	const triages = useGetEntities<TriageTypes.ITriageRead>('patient-triage', {
		encounterId
	})?.data;

	return (
		<RootStyle>
			<TableContainer className={classes.tableWrapper}>
				<Table>
					<ListHead
						order="asc"
						orderBy=""
						headLabel={tableColumns}
						rowCount={filteredDataList.length}
						numSelected={selected.length}
						onRequestSort={() => {
							console.log('sort');
						}}
						onSelectAllClick={() => {
							console.log('select all');
						}}
					/>
					<TableBody>
						{triages
							?.slice(
								page * rowsPerPage,
								page * rowsPerPage + rowsPerPage
							)
							.map((data, index) => {
								return (
									<TableRow
										key={uuid()}
										tabIndex={-1}
										role="checkbox"
									>
										<TableCell
											colSpan={tableColumns.length + 1}
										>
											<Accordion
												expanded={expanded === index}
												onChange={handleChange(index)}
											>
												<AccordionSummary
													expandIcon={
														<ExpandMoreIcon />
													}
													aria-controls={`panel${index}-content`}
													id={`panel${index}-header`}
												>
													<Grid container spacing={5}>
														<Grid item xs={2.5}>
															<Typography
																variant="subtitle2"
																noWrap
															>
																{
																	data.patientStatus
																}
															</Typography>
														</Grid>
														<Grid item xs={2}>
															<Typography
																variant="subtitle2"
																noWrap
																className={
																	classes.leftOne
																}
															>
																{data.heartRate}
															</Typography>
														</Grid>
														<Grid item xs={1.5}>
															<Typography
																variant="subtitle2"
																noWrap
																className={
																	classes.leftTwo
																}
															>
																{
																	data.bloodPressure
																}
															</Typography>
														</Grid>
														<Grid
															item
															xs={3}
															alignItems="center"
															style={{
																marginLeft: '8%'
															}}
														>
															<Typography
																variant="subtitle2"
																noWrap
															>
																{
																	data.bloodOxygenation
																}
															</Typography>
														</Grid>

														<Grid item xs={1.5}>
															<Typography
																variant="subtitle2"
																noWrap
																className={
																	classes.leftFour
																}
															>
																{TimeFormatter.fDate(
																	data.createdAt
																)}
															</Typography>
														</Grid>
													</Grid>
												</AccordionSummary>
												<AccordionDetails
													className={
														classes.accordionStyle
													}
												>
													<Typography
														variant="h6"
														className={classes.typo}
													>
														Triage Details
													</Typography>
													<Grid
														container
														spacing={2}
														className={
															classes.bottomSpace
														}
													>
														<Grid item xs={4}>
															<Typography variant="subtitle2">
																Patient Status
															</Typography>
															<Typography
																variant="body2"
																className={
																	classes.leftSpace
																}
															>
																{
																	data.patientStatus
																}
															</Typography>
														</Grid>
														<Grid item xs={4}>
															<Typography variant="subtitle2">
																Temperature
															</Typography>
															<Typography
																variant="body2"
																className={
																	classes.leftSpace
																}
															>
																{
																	data.temperature
																}
															</Typography>
														</Grid>
														<Grid item xs={4}>
															<Typography variant="subtitle2">
																Blood Pressure
															</Typography>
															<Typography
																variant="body2"
																className={
																	classes.leftSpace
																}
															>
																{
																	data.bloodPressure
																}
															</Typography>
														</Grid>
													</Grid>
													<Grid
														container
														spacing={2}
														className={
															classes.bottomSpace
														}
													>
														<Grid item xs={4}>
															<Typography variant="subtitle2">
																Respiratory
																Rate(BPM)
															</Typography>
															<Typography
																variant="body2"
																className={
																	classes.leftSpace
																}
															>
																{
																	data.respiratoryRate
																}
															</Typography>
														</Grid>
														<Grid item xs={4}>
															<Typography variant="subtitle2">
																Blood
																Oxygenation(%)
															</Typography>
															<Typography
																variant="body2"
																className={
																	classes.leftSpace
																}
															>
																{
																	data.bloodOxygenation
																}
															</Typography>
														</Grid>
														<Grid item xs={4}>
															<Typography variant="subtitle2">
																Weight(kg)
															</Typography>
															<Typography
																variant="body2"
																className={
																	classes.leftSpace
																}
															>
																{data.weight}
															</Typography>
														</Grid>
													</Grid>
													<Grid
														container
														spacing={2}
														className={
															classes.bottomSpace
														}
													>
														<Grid item xs={4}>
															<Typography variant="subtitle2">
																MUAC(cm)
															</Typography>
															<Typography
																variant="body2"
																className={
																	classes.leftSpace
																}
															>
																{data.MUAC}
															</Typography>
														</Grid>
														<Grid item xs={4}>
															<Typography variant="subtitle2">
																Height(cm)
															</Typography>
															<Typography
																variant="body2"
																className={
																	classes.leftSpace
																}
															>
																{data.heartRate}
															</Typography>
														</Grid>
														<Grid item xs={4}>
															<Typography variant="subtitle2">
																Heart Rate(BPM)
															</Typography>
															<Typography
																variant="body2"
																className={
																	classes.leftSpace
																}
															>
																{data.heartRate}
															</Typography>
														</Grid>
													</Grid>
												</AccordionDetails>
											</Accordion>
										</TableCell>
									</TableRow>
								);
							})}
						{emptyRows > 0 && (
							<TableRow style={{ height: 53 * emptyRows }}>
								<TableCell colSpan={6} />
							</TableRow>
						)}
					</TableBody>

					{isNotFound && (
						<TableBody>
							<TableRow>
								<TableCell align="center" colSpan={6}>
									<Box className={classes.notFoundBox}>
										<SearchNotFound searchQuery="" />
									</Box>
								</TableCell>
							</TableRow>
						</TableBody>
					)}
				</Table>
			</TableContainer>
		</RootStyle>
	);
};

export default TriageHistory;

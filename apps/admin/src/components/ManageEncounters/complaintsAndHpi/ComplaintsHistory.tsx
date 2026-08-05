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
import { ComplaintTypes, TimeFormatter } from 'shared-utils';
// for the accordions
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const tableColumns = [
	{ id: 'location', label: 'Location of discomfort', alignRight: false },
	{ id: 'duration', label: 'Duration of discomfort', alignRight: false },
	{ id: 'createdAt', label: 'Encounter Date', alignRight: false }
];
const classes = {
	tableWrapper: 'table-wrapper',
	bottomSpace: 'bottom-space',
	leftSpace: 'left-space',
	typo: 'typo',
	notFoundBox: 'not-found-box',
	accordionStyle: 'accordion-style',
	accordionValue: 'accordion-value'
};
// @typescript-eslint/no-empty-function
const RootStyle = styled('div')(({ theme }) => ({
	[`& .${classes.tableWrapper}`]: {
		minWidth: 800,
		maxHeight: '75vh', // Adjust the maximum height as needed
		overflowY: 'auto'
	},
	[`& .${classes.bottomSpace}`]: {
		marginBottom: '10px'
	},
	[`& .${classes.leftSpace}`]: {
		marginLeft: '10%'
	},
	[`& .${classes.typo}`]: {
		paddingBottom: '5px',
		color: '#E966A0'
	},
	[`& .${classes.notFoundBox}`]: {
		py: 3
	},
	[`& .${classes.accordionStyle}`]: {
		backgroundColor: theme.palette.grey[200]
	},
	[`& .${classes.accordionValue}`]: {
		opacity: 0.8,
		marginBottom: '10px'
	}
}));
const ComplaintsHistory = ({ encounterId }: { encounterId: string }) => {
	const [expanded, setExpanded] = useState<number | false>(false);

	const handleChange =
		(panel: number) =>
		(event: React.SyntheticEvent, isExpanded: boolean) => {
			setExpanded(isExpanded ? panel : false);
		};
	// @typescript-eslint/no-explicit-any
	const {
		page,
		selected,
		rowsPerPage,
		emptyRows,
		filteredDataList,
		isNotFound
	} = useTableActions<any>();

	const triages = useGetEntities<ComplaintTypes.IComplaintsRead>(
		'complaints',
		{
			encounterId
		}
	)?.data;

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
							// do nothing
						}}
						onSelectAllClick={() => {
							// do nothing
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
										className={classes.bottomSpace}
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
													<Grid container spacing={2}>
														<Grid item xs={4}>
															<Typography
																variant="subtitle2"
																noWrap
															>
																{data.location}
															</Typography>
														</Grid>
														<Grid item xs={5}>
															<Typography
																variant="subtitle2"
																noWrap
																className={
																	classes.leftSpace
																}
															>
																{data.duration}
															</Typography>
														</Grid>
														<Grid item xs={3}>
															<Typography
																variant="subtitle2"
																noWrap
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
														Complaints Details
													</Typography>
													<Grid container spacing={2}>
														<Grid
															item
															xs={12}
															md={4}
														>
															<Grid
																container
																direction="column"
															>
																<Grid
																	item
																	xs={4}
																>
																	<Typography variant="subtitle2">
																		Location
																		of
																		Discomfort
																	</Typography>
																	<Typography
																		variant="body2"
																		className={
																			classes.accordionValue
																		}
																	>
																		{
																			data.location
																		}
																	</Typography>
																</Grid>
																<Grid
																	item
																	xs={4}
																>
																	<Typography variant="subtitle2">
																		Duration
																		of
																		Discomfort
																	</Typography>
																	<Typography
																		variant="body2"
																		className={
																			classes.accordionValue
																		}
																	>
																		{
																			data.duration
																		}
																	</Typography>
																</Grid>
																<Grid
																	item
																	xs={4}
																>
																	<Typography variant="subtitle2">
																		Timing
																		of Day
																	</Typography>
																	<Typography
																		variant="body2"
																		className={
																			classes.accordionValue
																		}
																	>
																		{
																			data.timing
																		}
																	</Typography>
																</Grid>
															</Grid>
														</Grid>
														<Grid
															item
															xs={12}
															md={4}
														>
															{/* Second Grid */}
															<Grid
																container
																direction="column"
															>
																<Grid
																	item
																	xs={4}
																>
																	<Typography variant="subtitle2">
																		Aggravating/relieving
																		factors
																	</Typography>
																	<Typography variant="body2">
																		{
																			data.painInfluences
																		}
																	</Typography>
																</Grid>
															</Grid>
														</Grid>
														<Grid
															item
															xs={12}
															md={4}
														>
															{/* Third Grid */}
															<Grid
																container
																direction="column"
															>
																<Grid
																	item
																	xs={5}
																>
																	<Typography variant="subtitle2">
																		Associated
																		Symptoms
																	</Typography>
																	<Typography variant="body2">
																		{
																			data.associatedSymptoms
																		}
																	</Typography>
																</Grid>
															</Grid>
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
								<TableCell colSpan={tableColumns.length} />
							</TableRow>
						)}
					</TableBody>

					{isNotFound && (
						<TableBody>
							<TableRow>
								<TableCell
									align="center"
									colSpan={tableColumns.length}
								>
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

export default ComplaintsHistory;

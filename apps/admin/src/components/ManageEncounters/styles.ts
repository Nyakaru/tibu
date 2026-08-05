import makeStyles from '@mui/styles/makeStyles';
import createStyles from '@mui/styles/createStyles';
import { Theme } from '@mui/material';

const styles = makeStyles((theme: Theme) =>
	createStyles({
		paper: {
			margin: 'auto'
		},
		searchBar: {
			borderBottom: '1px solid rgba(0, 0, 0, 0.12)'
		},
		searchInput: {
			fontSize: theme.typography.fontSize
		},
		block: {
			display: 'block'
		},
		datagrid: {
			border: 'none'
		},
		datagridContainer: {
			height: 'calc(100vh - 85px)',
			width: '100%'
		},
		contentWrapper: {
			margin: '10px'
		},
		table: {
			'& .MuiDataGrid-row': {
				'&:hover': {
					cursor: 'pointer'
				}
			}
		}
	})
);

export default styles;

import { useTable, useSortBy } from 'react-table';

import cls from './Table.module.scss';

interface Column {
    Header: string;
    accessor: string;
}

interface Row {
    [key: string]: string | number;
}

interface TableProps {
    columns: Column[];
    data: Row[];
}

const Table = ({ columns, data }: TableProps) => {
	const {
		getTableProps,
		getTableBodyProps,
		headerGroups,
		rows,
		prepareRow,
	} = useTable(
		{
			columns,
			data,
		},
		useSortBy
	);

	return (
		<table {...getTableProps()} className={cls.table}>
			<thead>
				{headerGroups.map((headerGroup) => (
					<tr key={headerGroup.id} {...headerGroup.getHeaderGroupProps()}>
						{headerGroup.headers.map((column: any) => (
							<th key={column.id} {...column.getHeaderProps(column.getSortByToggleProps())} className={cls.th}>
								{column.render('Header')}
								<span>
									{column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : ''}
								</span>
							</th>
						))}
					</tr>
				))}
			</thead>
			<tbody {...getTableBodyProps()}>
				{rows.map((row, i) => {
					prepareRow(row);
					return (
						<tr key={row.id} {...row.getRowProps()}>
							{row.cells.map((cell) => {
								return <td key={cell.value} {...cell.getCellProps()} className={cls.td}>{cell.render('Cell')}</td>;
							})}
						</tr>
					);
				})}
			</tbody>
		</table>
	);
};

export default Table;

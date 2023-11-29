import React from 'react';
import { useTable, useSortBy } from 'react-table';
import { Droppable, Draggable } from 'react-beautiful-dnd';

interface Column {
  Header: string;
  accessor: string;
}
interface Row {
  id: string;
  [key: string]: string | number;
}

interface TableProps {
  columns: Column[];
  data: Row[];
}

const Table: React.FC<TableProps> = ({ columns, data }) => {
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

	console.log('Table Rows:', rows);

	return (
		<table {...getTableProps()}>
			<thead>
				{headerGroups.map((headerGroup) => (
					<tr key={headerGroup.id} {...headerGroup.getHeaderGroupProps()}>
						{headerGroup.headers.map((column: any) => (
							<th key={column.id} {...column.getHeaderProps(column.getSortByToggleProps())}>
								{column.render('Header')}
								<span>{column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : ''}</span>
							</th>
						))}
					</tr>
				))}
			</thead>
			<Droppable droppableId='ROOT' type="group">
				{(provided) => (
					<tbody {...getTableBodyProps()} ref={provided.innerRef}>
						{rows.map((row, index) => {
							prepareRow(row);
							const item = row.original as Row;
	
							return (
								<Draggable key={item.id} draggableId={item.id.toString()} index={index}>
									{(provided) => (
										<tr
											{...provided.draggableProps}
											{...provided.dragHandleProps}
											ref={provided.innerRef}
										>
											{row.cells.map((cell) => (
												<td key={cell.column.id} {...cell.getCellProps()}>{cell.render('Cell')}</td>
											))}
										</tr>
									)}
								</Draggable>
							);
						})}
						{provided.placeholder}
					</tbody>
				)}
			</Droppable>
		</table>
	);
};

export default Table;

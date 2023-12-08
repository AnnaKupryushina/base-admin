import React from 'react';
import { useTable, useSortBy } from 'react-table';

import { useDragDrop } from 'shared/lib/hooks/useDragDrop';

import cls from './Table.module.scss';

interface Column {
  Header: string;
  accessor: string;
}

interface Row {
  id: string;
  [key: string]: string | number;
}

interface TableProps {
  tableColumns: Column[];
  data: Row[];
}

const Table: React.FC<TableProps> = ({ tableColumns, data }) => {
	const {
		draggedIndex: draggedRow,
		items: rows,
		onDragStart: handleRowDragStart,
		onDragOver: handleRowDragOver,
		onDragEnd: handleRowDragEnd,
	} = useDragDrop(data);

	const {
		draggedIndex: draggedColumn,
		items: columns,
		onDragStart: handleColumnDragStart,
		onDragOver: handleColumnDragOver,
		onDragEnd: handleColumnDragEnd,
	} = useDragDrop(tableColumns);

	const {
		getTableProps,
		getTableBodyProps,
		headerGroups,
		rows: tableRows,
		prepareRow,
	} = useTable(
		{
			columns,
			data: rows,
		},
		useSortBy
	);

	return (
		<table className={cls.table} {...getTableProps()}>
			<thead>
				{headerGroups.map((headerGroup) => (
					<tr key={headerGroup.id} {...headerGroup.getHeaderGroupProps()}>
						{headerGroup.headers.map((column: any, columnIndex: number) => (
							<th
								key={column.id}
								{...column.getHeaderProps(column.getSortByToggleProps())}
								className={`${cls.th} ${draggedColumn === columnIndex ? cls.dragged : ''}`}
								onDragStart={(e) => handleColumnDragStart(e, columnIndex)}
								onDragOver={(e) => handleColumnDragOver(e, columnIndex)}
								onDragEnd={handleColumnDragEnd}
								draggable
							>
								{column.render('Header')}
								<span>{column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : ''}</span>
							</th>
						))}
					</tr>
				))}
			</thead>
			<tbody {...getTableBodyProps()}>
				{tableRows.map((row, rowIndex) => {
					prepareRow(row);

					return (
						<tr
							key={row.id}
							{...row.getRowProps()}
							className={`${cls.tr} ${draggedRow === rowIndex ? cls.dragged : ''}`}
							onDragStart={(e) => handleRowDragStart(e, rowIndex)}
							onDragOver={(e) => handleRowDragOver(e, rowIndex)}
							onDragEnd={handleRowDragEnd}
							draggable
						>
							{row.cells.map((cell) => (
								<td key={cell.column.id} {...cell.getCellProps()} className={cls.td}>
									{cell.render('Cell')}
								</td>
							))}
						</tr>
					);
				})}
			</tbody>
		</table>
	);
};

export default Table;

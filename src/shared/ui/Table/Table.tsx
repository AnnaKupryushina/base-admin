import React, { useState } from 'react';
import { useTable, useSortBy } from 'react-table';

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
  columns: Column[];
  data: Row[];
  onRowDragStart: (e: React.DragEvent, index: number) => void;
  onRowDragOver: (e: React.DragEvent, index: number) => void;
  onRowDragEnd: () => void;
  onColumnDragStart: (e: React.DragEvent, index: number) => void;
  onColumnDragOver: (e: React.DragEvent, index: number) => void;
  onColumnDragEnd: () => void;
  draggedRow: number | null;
  draggedColumn: number | null;
}

const Table: React.FC<TableProps> = ({
	columns,
	data,
	onRowDragStart,
	onRowDragOver,
	onRowDragEnd,
	onColumnDragStart,
	onColumnDragOver,
	onColumnDragEnd,
	draggedRow,
	draggedColumn,
}) => {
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
		<table className={cls.table} {...getTableProps()}>
			<thead>
				{headerGroups.map((headerGroup) => (
					<tr key={headerGroup.id} {...headerGroup.getHeaderGroupProps()}>
						{headerGroup.headers.map((column: any, columnIndex: number) => (
							<th
								key={column.id}
								{...column.getHeaderProps(column.getSortByToggleProps())}
								className={`${cls.th} ${draggedColumn === columnIndex ? cls.dragged : ''}`}
								onDragStart={(e) => onColumnDragStart(e, columnIndex)}
								onDragOver={(e) => onColumnDragOver(e, columnIndex)}
								onDragEnd={onColumnDragEnd}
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
				{rows.map((row, rowIndex) => {
					prepareRow(row);

					return (
						<tr
							key={row.id}
							{...row.getRowProps()}
							className={`${cls.tr} ${draggedRow === rowIndex ? cls.dragged : ''}`}
							onDragStart={(e) => onRowDragStart(e, rowIndex)}
							onDragOver={(e) => onRowDragOver(e, rowIndex)}
							onDragEnd={onRowDragEnd}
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

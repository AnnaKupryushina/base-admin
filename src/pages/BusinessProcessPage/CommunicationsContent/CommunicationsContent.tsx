import React from 'react';
import { useTable, useSortBy } from 'react-table';
import cls from './CommunicationsContent.module.scss';

const CommunicationsContent = () => {

	const data = React.useMemo(
		() => [
			{
				name: 'Communication 1',
				recipient: 'Recipient 1',
				post: 'Post 1',
				dueDate: '2023-12-31',
				priority: 'High',
				decision: 'Decision 1',
			},
			{
				name: 'Communication 2',
				recipient: 'Recipient 2',
				post: 'Post 2',
				dueDate: '2023-11-15',
				priority: 'Medium',
				decision: 'Decision 2',
			},
			{
				name: 'Communication 2',
				recipient: 'Recipient 2',
				post: 'Post 2',
				dueDate: '2023-11-15',
				priority: 'Medium',
				decision: 'Decision 2',
			},
		],
		[]
	);

	const columns = React.useMemo(
		() => [
			{
				Header: 'Наименование',
				accessor: 'name',
			},
			{
				Header: 'Кому',
				accessor: 'age',
			},
			{
				Header: 'Пост',
				accessor: 'country',
			},
			{
				Header: 'Срок выполнения',
				accessor: 'due date',
			},
			{
				Header: 'Приоритет',
				accessor: 'priority',
			},
			{
				Header: 'Решение',
				accessor: 'decision',
			},
		],
		[]
	);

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
		<div className={cls.tableContainer}>
			<div className={cls.scrollContainer}>
				<div className={cls.scrollTableContainer}>
					<table {...getTableProps()}>
						<thead>
							{headerGroups.map((headerGroup) => (
								<tr {...headerGroup.getHeaderGroupProps()}>
									{headerGroup.headers.map((column) => (
										//@ts-ignore
										<th {...column.getHeaderProps(column.getSortByToggleProps())}>
											{column.render('Header')}
											<span>
												{/* @ts-ignore */}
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
									<tr {...row.getRowProps()}>
										{row.cells.map((cell) => {
											return <td {...cell.getCellProps()}>{cell.render('Cell')}</td>;
										})}
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			</div>
		</div>

	);
};

export default CommunicationsContent;

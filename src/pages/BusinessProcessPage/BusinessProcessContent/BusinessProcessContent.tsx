import { useEffect } from 'react';

import Table from 'shared/ui/Table/Table';
import { useDragDrop } from 'shared/lib/hooks/useDragDrop';

import cls from './BusinessProcessContent.module.scss';


const BusinessProcessContent = () => {

	const initialRows = [
		{
			id: '8',
			name: 'Item 1',
			creator: 'User 1',
			subject: 'Subject 1',
			business: 'Business 1',
			amount: 100,
			fund: 'Fund 1',
			responsible: 'User 2',
			stage: 'Stage 1',
			taskStatus: 'Status 1',
			priority: 'High',
			deadline: '2023-12-31',
			paymentDeadline: '2023-12-15',
			decision: 'Decision 1',
		},
		{
			id: '6',
			name: 'Item 2',
			creator: 'User 3',
			subject: 'Subject 2',
			business: 'Business 2',
			amount: 200,
			fund: 'Fund 2',
			responsible: 'User 4',
			stage: 'Stage 2',
			taskStatus: 'Status 2',
			priority: 'Low',
			deadline: '2023-11-30',
			paymentDeadline: '2023-11-15',
			decision: 'Decision 2',
		},
		{
			id: '7',
			name: 'Item 3',
			creator: 'User 4',
			subject: 'Subject 3',
			business: 'Business 3',
			amount: 300,
			fund: 'Fund 3',
			responsible: 'User 5',
			stage: 'Stage 3',
			taskStatus: 'Status 3',
			priority: 'Low',
			deadline: '2023-11-30',
			paymentDeadline: '2023-11-15',
			decision: 'Decision 3',
		},
	];

	const initialColumns = [
		{
			id: '14574',
			droppableId:'2',
			Header: 'Наименование',
			accessor: 'name',
		},
		{
			id: '27457',
			Header: 'Создатель',
			accessor: 'creator',
		},
		{
			id: '357842',
			Header: 'Предмет заказа',
			accessor: 'subject',
		},
		{
			Header: 'Бизнес',
			accessor: 'business',
		},
		{
			Header: 'Сумма',
			accessor: 'amount',
		},
		{
			Header: 'Фонд',
			accessor: 'fund',
		},
		{
			Header: 'Ответственный',
			accessor: 'responsible',
		},
		{
			Header: 'Этап',
			accessor: 'stage',
		},
		{
			Header: 'Статус задачи',
			accessor: 'taskStatus',
		},
		{
			Header: 'Приоритет',
			accessor: 'priority',
		},
		{
			Header: 'Дата дедлайна',
			accessor: 'deadline',
		},
		{
			Header: 'Крайний срок оплаты',
			accessor: 'paymentDeadline',
		},
		{
			Header: 'Решение',
			accessor: 'decision',
		},
	];

	const {
		draggedIndex: draggedRow,
		items: rows,
		onDragStart: handleRowDragStart,
		onDragOver: handleRowDragOver,
		onDragEnd: handleRowDragEnd,
	} = useDragDrop(initialRows);

	const {
		draggedIndex: draggedColumn,
		items: columns,
		onDragStart: handleColumnDragStart,
		onDragOver: handleColumnDragOver,
		onDragEnd: handleColumnDragEnd,
	} = useDragDrop(initialColumns);

	useEffect(() => {
		localStorage.setItem('rows', JSON.stringify(rows));
		localStorage.setItem('columns', JSON.stringify(columns));
	}, [rows, columns]);

	return (
		<div className={cls.tableContainer}>
			<div className={cls.scrollTableContainer}>
				<Table
					columns={columns}
					data={rows}
					onRowDragStart={handleRowDragStart}
					onRowDragOver={handleRowDragOver}
					onRowDragEnd={handleRowDragEnd}
					onColumnDragStart={handleColumnDragStart}
					onColumnDragOver={handleColumnDragOver}
					onColumnDragEnd={handleColumnDragEnd}
					draggedRow={draggedRow}
					draggedColumn={draggedColumn}
				/>
			</div>
		</div>
	);
};

export default BusinessProcessContent;

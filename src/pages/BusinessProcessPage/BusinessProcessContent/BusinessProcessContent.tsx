import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, DropResult } from 'react-beautiful-dnd';

import Table from 'shared/ui/Table/Table';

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

	const [rows, setRows] = useState(() => {
		const storedRows = localStorage.getItem('rows');
		return storedRows ? JSON.parse(storedRows) : initialRows;
	});

	const [columns, setColumns] = useState(() => {
		const storedColumns = localStorage.getItem('columns');
		return storedColumns ? JSON.parse(storedColumns) : initialColumns;
	});

	useEffect(() => {
		localStorage.setItem('rows', JSON.stringify(rows));
		localStorage.setItem('columns', JSON.stringify(columns));
	}, [rows, columns]);

	const handleDragEnd = (result: DropResult) => {

		if (!result.destination) {
			return; 
		}

		if (result.type === 'COLUMN') {
			const newColumns = Array.from(columns);
			const [reorderedColumn] = newColumns.splice(result.source.index, 1);
			newColumns.splice(result.destination.index, 0, reorderedColumn);
			setColumns(newColumns);
		} else {
			const newRows = Array.from(rows);
			const [reorderedRows] = newRows.splice(result.source.index, 1);
			newRows.splice(result.destination.index, 0, reorderedRows);
			setRows(newRows);
		}
	};

	return (
		<DragDropContext onDragEnd={handleDragEnd}>
			<div className={cls.tableContainer}>
				<div className={cls.scrollTableContainer}>
					<Droppable droppableId='ROOT' type="group">
						{(provided) => (
							<div ref={provided.innerRef} {...provided.droppableProps}>
								<Table columns={columns} data={rows}/>
							</div>
						)}
					</Droppable>
				</div>
			</div>
		</DragDropContext>
	);
};

export default BusinessProcessContent;

import React, { useState } from 'react';
import { DragDropContext } from 'react-beautiful-dnd';
import cls from './BusinessProcessContent.module.scss';
import Table from 'shared/ui/Table/Table';

const BusinessProcessContent = () => {

	const items = [
		{
			id: '1',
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
			id: '2',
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
	];

	const [columns, setColumns] = useState([
		{
			id: '14574',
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
	]);
	console.log(setColumns);

	return (
		<DragDropContext onDragEnd={() => {console.log('drag-drop event occur');}}>
			<div className={cls.tableContainer}>
				<div className={cls.scrollTableContainer}>
					<Table columns={columns} data={items}/>
				</div>
			</div>
		</DragDropContext>
	);
};

export default BusinessProcessContent;

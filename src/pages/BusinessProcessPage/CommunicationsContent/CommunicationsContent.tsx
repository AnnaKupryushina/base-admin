import React, { useState } from 'react';
import cls from './CommunicationsContent.module.scss';
import Table from 'shared/ui/Table/Table';

const CommunicationsContent = () => {

	const data = [
		{
			id: '1',
			name: 'Communication 1',
			recipient: 'Recipient 1',
			post: 'Post 1',
			dueDate: '2023-12-31',
			priority: 'High',
			decision: 'Decision 1',
		},
		{
			id: '2',
			name: 'Communication 2',
			recipient: 'Recipient 2',
			post: 'Post 2',
			dueDate: '2023-11-15',
			priority: 'Medium',
			decision: 'Decision 2',
		},
		{
			id: '3',
			name: 'Communication 2',
			recipient: 'Recipient 2',
			post: 'Post 2',
			dueDate: '2023-11-15',
			priority: 'Medium',
			decision: 'Decision 2',
		},
	];

	const [columns, setColumns] = useState([
		{
			id: '17584',
			Header: 'Наименование',
			accessor: 'name',
		},
		{
			id: '2758',
			Header: 'Кому',
			accessor: 'recipient',
		},
		{
			id: '389675',
			Header: 'Пост',
			accessor: 'post',
		},
		{
			Header: 'Срок выполнения',
			accessor: 'dueDate',
		},
		{
			Header: 'Приоритет',
			accessor: 'priority',
		},
		{
			Header: 'Решение',
			accessor: 'decision',
		},
	]);

	return (
		<div className={cls.tableContainer}>
			<div className={cls.scrollContainer}>
				<div className={cls.scrollTableContainer}>
					<Table columns={columns} data={data} />
				</div>
			</div>
		</div>
	);
};

export default CommunicationsContent;

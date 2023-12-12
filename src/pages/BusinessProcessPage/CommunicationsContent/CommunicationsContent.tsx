
import Table from 'shared/ui/Table/Table';

import cls from './CommunicationsContent.module.scss';

const CommunicationsContent = () => {

	const initCommunicationRows = [
		{
			id: '85',
			name: 'Communication 1',
			recipient: 'Recipient 1',
			post: 'Post 1',
			dueDate: '2023-12-31',
			priority: 'High',
			decision: 'Decision 1',
		},
		{
			id: '86',
			name: 'Communication 2',
			recipient: 'Recipient 2',
			post: 'Post 2',
			dueDate: '2023-11-15',
			priority: 'Medium',
			decision: 'Decision 2',
		},
		{
			id: '48',
			name: 'Communication 3',
			recipient: 'Recipient 3',
			post: 'Post 3',
			dueDate: '2023-11-15',
			priority: 'Low',
			decision: 'Decision 3',
		},
		{
			id: '50',
			name: 'Communication 4',
			recipient: 'Recipient 4',
			post: 'Post 4',
			dueDate: '2023-11-15',
			priority: 'Low',
			decision: 'Decision 4',
		},
	];

	const initCommunicationColumns = [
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
	];

	return (
		<div className={cls.tableContainer}>
			<div className={cls.scrollContainer}>
				<Table
					tableColumns={initCommunicationColumns}
					data={initCommunicationRows}
				/>
			</div>
		</div>
	);
};

export default CommunicationsContent;

import React from 'react';
import cls from './CommunicationsContent.module.scss';

const CommunicationsContent = () => {
	const communicationsData = [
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
	];

	return (
		<div className={cls.tableContainer}>
			<div className={cls.scrollContainer}>
				<ul className={cls.businessProcessTable}>
					<li className={cls.headerRow}>
						<div>Наименование</div>
						<div>Кому</div>
						<div>Пост</div>
						<div>Срок выполнения</div>
						<div>Приоритет</div>
						<div>Решение</div>
					</li>
					{communicationsData.map((item, index) => (
						<li key={index} className={cls.dataRow}>
							<div>{item.name}</div>
							<div>{item.recipient}</div>
							<div>{item.post}</div>
							<div>{item.dueDate}</div>
							<div>{item.priority}</div>
							<div>{item.decision}</div>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
};

export default CommunicationsContent;

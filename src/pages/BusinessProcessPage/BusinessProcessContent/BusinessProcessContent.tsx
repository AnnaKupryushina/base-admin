import React from 'react';
import cls from './BusinessProcessContent.module.scss';

const BusinessProcessContent = () => {
	const items = [
		{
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

	return (
		<div className={cls.tableContainer}>
			<div className={cls.scrollContainer}>
				<ul className={cls.businessProcessTable}>
					<li className={cls.headerRow}>
						<div>Наименование</div>
						<div>Создатель</div>
						<div>Предмет заказа</div>
						<div>Бизнес</div>
						<div>Сумма</div>
						<div>Фонд</div>
						<div>Ответственный</div>
						<div>Этап</div>
						<div>Статус задачи</div>
						<div>Приоритет</div>
						<div>Дата дедлайна</div>
						<div>Крайний срок оплаты</div>
						<div>Решение</div>
					</li>
					{items.map((item, index) => (
						<li key={index} className={cls.dataRow}>
							<div>{item.name}</div>
							<div>{item.creator}</div>
							<div>{item.subject}</div>
							<div>{item.business}</div>
							<div>{item.amount}</div>
							<div>{item.fund}</div>
							<div>{item.responsible}</div>
							<div>{item.stage}</div>
							<div>{item.taskStatus}</div>
							<div>{item.priority}</div>
							<div>{item.deadline}</div>
							<div>{item.paymentDeadline}</div>
							<div>{item.decision}</div>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
};

export default BusinessProcessContent;

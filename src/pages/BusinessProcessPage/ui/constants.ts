export const initCommunicationRows = [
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

export const initCommunicationColumns = [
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

export const initialRows = [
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

export const initialColumns = [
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

import { Administration, Communications } from './types/permissionsSet';

export const permissionsData = [
	{
		title: 'Администрирование',
		name: 'Administration',
		nested: [
			{
				title: 'Управление пользователями',
				nested: [
					{
						title: 'Создание пользователей',
						name: Administration.CreateUser,
					},
					{
						title: 'Редактирование пользователей',
						name: Administration.EditUser,
					},
					{
						title: 'Удаление пользователей',
						name: Administration.DeleteUser,
					}
				],
			},
			{
				title: 'Назначение ролей и прав доступа',
				nested: [
					{
						title: 'Создание ролей',
						name:  Administration.CreateRole,
					},
					{
						title: 'Редактирование ролей',
						name:  Administration.EditRole,
					},
					{
						title: 'Редактирование прав ролей',
						name:  Administration.EditRoleAuthorities,
					},
					{
						title: 'Удаление ролей',
						name: Administration.DeleteRole
					},
				],
			},
		],
	},
	{
		title: 'Коммуникации',
		name: 'Communications',
		nested: [
			{
				title: 'Создание коммуникаций',
				name: 'CREATE_COMMUNICATIONS',
				nested: [
					{
						title: 'Себе(необходима возможность определять к каким конкретно шаблонам дается доступ)',
						name: Communications.CreateOwnCommunication
					},
					{
						title: 'Своей группе сотрудников',
						name: Communications.CreateGroupCommunication
					},
					{
						title: 'Другим сотрудникам',
						name: Communications.CreateAnyCommunication
					},
				],
			},
			{
				title: 'Просмотр созданных и полученных коммуникаций',
				name: 'VIEW_COMMUNICATIONS',
				nested: [
					{
						title: 'Своих',
						name:  Communications.ViewOwnCommunication
					},
					{
						title: 'Своей группы сотрудников (VIEW_GROUP_COMM)',
						name:  Communications.ViewGroupCommunication
					},
					{
						title: 'Других сотрудников (VIEW_ANY_COMM)',
						name: Communications.ViewAnyCommunication
					},
				],
			},
			{
				title: 'Работа с созданными коммуникациями',
				name: 'MANAGE_COMMUNICATIONS',
				nested: [
					{
						title: 'Установка статуса (SET_COMM_STATUS)',
						name:  Communications.SetCommunicationStatus
					},
					{
						title: 'Добавление комментариев',
						name:  Communications.AddCommentToCommunication
					},
				],
			},
			{
				title: 'Редактирование созданных коммуникаций',
				name: 'EDIT_COMMUNICATIONS',
				nested: [
					{
						title: 'Своих',
						name: Communications.EditOwnCommunication
					},
					{
						title: 'Своей группы сотрудников',
						name: Communications.EditGroupCommunication
					},
					{
						title: 'Других сотрудников',
						name: Communications.EditAnyCommunication
					},
				],
			},
			{
				title: 'Удаление созданных коммуникаций',
				name: 'DELETE_COMMUNICATIONS',
				nested: [
					{
						title: 'Своих',
						name: Communications.DeleteOwnCommunication
					},
					{
						title: 'Своей группы сотрудников',
						name: Communications.DeleteGroupCommunication
					},
					{
						title: 'Других сотрудников',
						name: Communications.DeleteAnyCommunication
					},
				],
			},
			{
				title: 'Управление настройками модуля коммуникаций',
				name: 'MANAGE_COMMUNICATION_SETTINGS',
				nested: [
					{
						title: 'Создание шаблонов',
						name: Communications.CreateTemplate
					},
					{
						title: 'Права доступа к созданным шаблонам',
						name: Communications.AccessAuthoritiesToTemplate
					},
					{
						title: 'Редактирование шаблонов',
						name: Communications.EditTemplate
					},
					{
						title: 'Удаление шаблонов',
						name: Communications.DeleteTemplate
					},
				],
			},
			{
				title: 'Отчеты и статистика по коммуникациям',
				name: 'VIEW_COMMUNICATIONS_STATS',
				nested: [
					{
						title: 'Просмотр отчетов и статистики по своей группе',
						name: Communications.ViewGroupCommunicationStats
					},
					{
						title: 'Просмотр отчетов и статистики других сотрудников',
						name: Communications.ViewCommunicationStats
					},
				],
			},
		],
	},
	{
		title: 'Проекты',
		name: 'Projects',
		nested: [
			{
				title: 'Создание проектов',
				name: 'CREATE_PROJECTS',
				nested: [
					{
						title: 'Своей группе сотрудников',
						name: 'CREATE_GROUP_PROJECT',
					},
					{
						title: 'Другим сотрудникам',
						name: 'CREATE_PROJECT',
					},
				],
			},
			{
				title: 'Просмотр информации о проектах',
				name: 'VIEW_PROJECTS',
				nested: [
					{
						title: 'Своей группы сотрудников',
						name: 'VIEW_GROUP_PROJECT',
					},
					{
						title: 'Других сотрудников',
						name: 'VIEW_PROJECT',
					},
				],
			},
			{
				title: 'Редактирование проектов',
				name: 'EDIT_PROJECTS',
				nested: [
					{
						title: 'Своей группы сотрудников',
						name: 'EDIT_GROUP_PROJECT',
					},
					{
						title: 'Других сотрудников',
						name: 'EDIT_PROJECT',
					},
				],
			},
			{
				title: 'Удаление проектов',
				name: 'DELETE_PROJECTS',
				nested: [
					{
						title: 'Своей группы сотрудников',
						name: 'DELETE_GROUP_PROJECT',
					},
					{
						title: 'Других сотрудников',
						name: 'DELETE_PROJECT',
					},
				],
			},
			{
				title: 'Управление статусами проектов',
				name: 'MANAGE_PROJECT_STATUSES',
				nested: [
					{
						title: 'Своей группы сотрудников',
						name: 'MANAGE_GROUP_PROJECT_STATUS',
					},
					{
						title: 'Других сотрудников',
						name: 'MANAGE_PROJECT_STATUS',
					},
				],
			},
			{
				title: 'Управление этапами проектов',
				name: 'MANAGE_PROJECT_STAGES',
				nested: [
					{
						title: 'Своей группы сотрудников',
						name: 'MANAGE_GROUP_PROJECT',
					},
					{
						title: 'Других сотрудников',
						name: 'MANAGE_PROJECT',
					},
				],
			},
		],
	},
	{
		title: 'Финансовое планирование',
		name: 'FinancialPlanning',
		nested: [
			{
				title: 'Финансовое планирование',
				name: 'FINANCIAL_PLANNING',
				nested: [
					{
						title: 'Создание финансовых планов',
						name: 'CREATE_FIN_PLAN',
					},
					{
						title: 'Просмотр финансовых планов',
						name: 'VIEW_FIN_PLAN',
					},
					{
						title: 'Редактирование финансовых планов',
						name: 'EDIT_FIN_PLAN',
					},
					{
						title: 'Утверждение финансовых планов',
						name: 'APPROVE_FIN_PLAN',
					},
					{
						title: 'Удаление финансовых планов',
						name: 'DELETE_FIN_PLAN',
					},
				],
			},
			{
				title: 'Бюджетирование',
				name: 'BUDGETING',
				nested: [
					{
						title: 'Формирование бюджета',
						name: 'CREATE_BUDGET',
					},
					{
						title: 'Просмотр созданных бюджетов',
						name: 'VIEW_BUDGET',
					},
					{
						title: 'Редактирование бюджета',
						name: 'EDIT_BUDGET',
					},
					{
						title: 'Утверждение бюджета',
						name: 'APPROVE_BUDGET',
					},
					{
						title: 'Удаление бюджета',
						name: 'DELETE_BUDGET',
					},
				],
			},
			{
				title: 'Фонды',
				name: 'Funds',
				nested: [
					{
						title: 'Создание фонда',
						name: 'CREATE_FUND',
					},
					{
						title: 'Просмотр созданных фондов',
						name: 'VIEW_FUND',
					},
					{
						title: 'Редактирование фондов',
						name: 'EDIT_FUND',
					},
					{
						title: 'Создание правил распределения финансов по фондам',
						name: 'CREATE_RULES_OF_FIN_DISTRIBUTION',
					},
					{
						title: 'Право доступа к перемещению д/с по фондам',
						name: 'MOVE_FIN_BETWEEN_FUNDS',
					},
					{
						title: 'Удаление фондов',
						name: 'DELETE_FUND',
					},
				],
			}
		]
	},
	{
		title: 'Документы',
		name: 'Documents',
		nested: [
			{
				title: 'Работа с документами',
				name: 'DocumentManagement',
				nested: [
					{
						title: 'Загрузка и публикация документов',
						name: 'UPLOAD_DOCUMENT',
					},
					{
						title: 'Просмотр документов',
						name: 'VIEW_DOCUMENT',
						nested: [
							{
								title: 'Своих',
								name: 'VIEW_OWN_DOCUMENT',
							},
							{
								title: 'Своей группы сотрудников',
								name: 'VIEW_GROUP_DOCUMENT',
							},
							{
								title: 'Других сотрудников',
								name: 'VIEW_ANY_DOCUMENT',
							},
						],
					},
					{
						title: 'Удаление документов',
						name: 'DELETE_DOCUMENT',
					},
				],
			},
			{
				title: 'Работа с категориями и подкатегориями документов',
				name: 'DocumentCategoryManagement',
				nested: [
					{
						title: 'Создание категорий и подкатегорий документов',
						name: 'CREATE_CATEGORY_OF_DOCUMENT',
						nested: [],
					},
					{
						title: 'Редактирование категорий и подкатегорий документов',
						name: 'EDIT_CATEGORY_OF_DOCUMENT',
						nested: [],
					},
					{
						title: 'Удаление категорий и подкатегорий документов',
						name: 'DELETE_CATEGORY_OF_DOCUMENT',
						nested: [],
					},
				],
			}
		],
	},
	{
		title: 'Организационная структура',
		name: 'OrgStructure',
		nested: [
			{
				title: 'Создание структуры',
				name: 'CreateOrgStructure',
				nested: [
					{
						title: 'Создание уровней структуры',
						name: 'CREATE_LEVELS_OF_ORG_STRUCTURE',
						nested: [],
					},
					{
						title: 'Установление иерархических связей между уровнями структуры',
						name: 'CREATE_HIERARCHY_OF_ORG_STRUCTURE',
						nested: [],
					},
					{
						title: 'Добавление сотрудников в иерархию и назначение им соответствующих должностей',
						name: 'ADD_USER_TO_ORG_STRUCTURE',
						nested: [],
					},
				],
			},
			{
				title: 'Просмотр структуры и профилей сотрудников',
				name: 'ViewOrgStructure',
				nested: [
					{
						title: 'Отображение организационной структуры',
						name: 'VIEW_ORG_STRUCTURE',
						nested: [],
					},
					{
						title: 'Отображение сотрудников в организационной структуре',
						name: 'VIEW_USERS_IN_ORG_STRUCTURE',
						nested: [],
					},
					{
						title: 'Отображение общедоступной информации в профиле сотрудников',
						name: 'VIEW_COMMON_INFO_IN_USER_PROFILE',
						nested: [
							{
								title: 'Общая информация',
								name: 'VIEW_COMMON_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Корпоративная информация',
								name: 'VIEW_CORP_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Контакты',
								name: 'VIEW_CONTACT_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Заявления и запросы сотрудника',
								name: 'VIEW_REQUEST_INFO_IN_USER_PROFILE',
							}
						],
					},
					{
						title: 'Отображение sensitive-информации в профиле сотрудников',
						name: 'VIEW_SENSITIVE_INFO',
						nested: [
							{
								title: 'Общая информация',
								name: 'VIEW_SENSITIVE_COMMON_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Корпоративная информация',
								name: 'VIEW_SENSITIVE_CORP_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Контакты',
								name: 'VIEW_SENSITIVE_CONTACT_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Заявления и запросы сотрудника',
								name: 'VIEW_SENSITIVE_REQUEST_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Идентификационные данные',
								name: 'VIEW_SENSITIVE_ID_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Образование',
								name: 'VIEW_SENSITIVE_EDUCATION_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Семейный статус',
								name: 'VIEW_SENSITIVE_FAMILY_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Финансовая информация',
								name: 'VIEW_SENSITIVE_FIN_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Трудовая и профессиональная история',
								name: 'VIEW_SENSITIVE_LABOR_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Дополнительная информация',
								name: 'VIEW_SENSITIVE_ADDITIONAL_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Медицинская информация',
								name: 'VIEW_SENSITIVE_MEDICAL_INFO_IN_USER_PROFILE',
							},
							{
								title: 'Информация о биометрических данных',
								name: 'VIEW_SENSITIVE_BIO_INFO_IN_USER_PROFILE',
							}
						],
					},
				],
			},
			{
				title: 'Редактирование структуры',
				name: 'EditOrgStructure',
				nested: [
					{
						title: 'Редактирование уровней структуры',
						name: 'EDIT_LEVELS_OF_ORG_STRUCTURE',
					},
					{
						title: 'Редактирование иерархических связей структуры',
						name: 'EDIT_HIERARCHY_OF_ORG_STRUCTURE',
					},
					{
						title: 'Редактирование сотрудников и их должностей в структуре',
						name: 'EDIT_USERS_IN_ORG_STRUCTURE',
					},
				],
			},
			{
				title: 'Удаление структуры',
				name: 'DeleteOrgStructure',
				nested: [
					{
						title: 'Удаление уровней структуры',
						name: 'DELETE_LEVELS_OF_ORG_STRUCTURE',
					},
					{
						title: 'Удаление иерархических связей между уровнями структуры',
						name: 'DELETE_HIERARCHY_OF_ORG_STRUCTURE',
					},
					{
						title: 'Удаление сотрудников из иерархии и удаление их должностей',
						name: 'DELETE_USERS_FROM_ORG_STRUCTURE',
					},
				],
			},
		],
	},
	{
		title: 'Бизнес-процессы',
		name: 'BusinessProcesses',
		nested: [
			{
				title: 'Маршруты, статусы и этапы',
				name: 'RoutesStatusesStages',
				nested: [
					{
						title: 'Создание маршрутов, статусов и этапов бизнес-процесса',
						name: 'CREATE_ROUTES_STATUSES_STAGES_OF_BUSINESS_PROC',
					},
					{
						title: 'Редактирование маршрутов, статусов и этапов бизнес-процесса',
						name: 'EDIT_ROUTES_STATUSES_STAGES_OF_BUSINESS_PROC',
					},
					{
						title: 'Удаление маршрутов, статусов и этапов бизнес-процесса',
						name: 'DELETE_ROUTES_STATUSES_STAGES_OF_BUSINESS_PROC',
					},
				],
			},
			{
				title: 'Шаблоны бизнес-процессов',
				name: 'BusinessProcessTemplates',
				nested: [
					{
						title: 'Создание шаблонов бизнес-процессов',
						name: 'CREATE_TEMPLATES_OF_BUSINESS_PROC',
					},
					{
						title: 'Право доступа к шаблонам бизнес-процессов',
						name: 'ACCESS_AUTHORITIES_TO_TEMPLATE_OF_BUSINESS_PROC',
					},
					{
						title: 'Редактирование шаблонов бизнес-процессов',
						name: 'EDIT_TEMPLATES_OF_BUSINESS_PROC',
					},
					{
						title: 'Удаление шаблонов бизнес-процессов',
						name: 'DELETE_TEMPLATES_OF_BUSINESS_PROC',
					},
				],
			},
			{
				title: 'Работа с задачами в рамках бизнес-процесса',
				name: 'TasksInBusinessProcesses',
				nested: [
					{
						title: 'Создание задачи',
						name: 'CREATE_TASK_OF_BUSINESS_PROC',
					},
					{
						title: 'Редактирование задачи',
						name: 'EDIT_TASK_OF_BUSINESS_PROC',
					},
					{
						title: 'Право выносить решение и оставлять комментарий у задачи',
						name: 'LEFT_COMMENT_ON_TASK_OF_BUSINESS_PROC',
					},
					{
						title: 'Право переназначения ответственного за выполнение задачи',
						name: 'REASSIGN_TASK_OF_BUSINESS_PROC',
					},
					{
						title: 'Право назначения приоритета у задачи',
						name: 'ASSIGN_TASK_PRIORITY_OF_BUSINESS_PROC',
					},
					{
						title: 'Право продления срока выполнения задачи',
						name: 'EXTEND_TASK_TIME_OF_BUSINESS_PROC',
					},
					{
						title: 'Закрытие задачи',
						name: 'CLOSE_TASK_OF_BUSINESS_PROC',
					},
					{
						title: 'Удаление задачи',
						name: 'DELETE_TASK_OF_BUSINESS_PROC',
					},
				],
			},
			{
				title: 'Просмотр задач и бизнес-процессов',
				name: 'ViewTasksAndProcesses',
				nested: [
					{
						title: 'Просмотр текущего состояния и статуса выполнения задач самостоятельно созданного бизнес-процесса',
						name: 'VIEW_OWN_TASK_STATUS_OF_BUSINESS_PROC',
					},
					{
						title: 'Просмотр текущего состояния и статуса выполнения задач бизнес-процессов своей группы сотрудников',
						name: 'VIEW_GROUP_TASK_STATUS_OF_BUSINESS_PROC',
					},
					{
						title: 'Просмотр текущего состояния и статуса выполнения задач бизнес-процессов других сотрудников',
						name: 'VIEW_TASK_STATUS_OF_BUSINESS_PROC',
					},
				],
			},
		],
	},
];
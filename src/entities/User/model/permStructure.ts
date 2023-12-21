import { Administration, BusinessProcess, BusinessProcessPermissions, Communications, Documents, FinancialPlanning, OrganizationalStructure, Projects } from './types/permissionsSet';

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
						name: Projects.CreateGroupProject
					},
					{
						title: 'Другим сотрудникам',
						name: Projects.CreateProject,
					},
				],
			},
			{
				title: 'Просмотр информации о проектах',
				name: 'VIEW_PROJECTS',
				nested: [
					{
						title: 'Своей группы сотрудников',
						name: Projects.ViewGroupProject,
					},
					{
						title: 'Других сотрудников',
						name: Projects.ViewProject,
					},
				],
			},
			{
				title: 'Редактирование проектов',
				name: 'EDIT_PROJECTS',
				nested: [
					{
						title: 'Своей группы сотрудников',
						name: Projects.EditGroupProject,
					},
					{
						title: 'Других сотрудников',
						name: Projects.EditProject,
					},
				],
			},
			{
				title: 'Удаление проектов',
				name: 'DELETE_PROJECTS',
				nested: [
					{
						title: 'Своей группы сотрудников',
						name: Projects.DeleteGroupProject,
					},
					{
						title: 'Других сотрудников',
						name: Projects.DeleteProject,
					},
				],
			},
			{
				title: 'Управление статусами проектов',
				name: 'MANAGE_PROJECT_STATUSES',
				nested: [
					{
						title: 'Своей группы сотрудников',
						name: Projects.ManageGroupProjectStatus,
					},
					{
						title: 'Других сотрудников',
						name: Projects.ManageProjectStatus,
					},
				],
			},
			{
				title: 'Управление этапами проектов',
				name: 'MANAGE_PROJECT_STAGES',
				nested: [
					{
						title: 'Своей группы сотрудников',
						name: Projects.ManageGroupProject,
					},
					{
						title: 'Других сотрудников',
						name: Projects.ManageProject,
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
						name: FinancialPlanning.CreateFinancialPlan,
					},
					{
						title: 'Просмотр финансовых планов',
						name: FinancialPlanning.ViewFinancialPlan,
					},
					{
						title: 'Редактирование финансовых планов',
						name: FinancialPlanning.EditFinancialPlan,
					},
					{
						title: 'Утверждение финансовых планов',
						name: FinancialPlanning.ApproveFinancialPlan,
					},
					{
						title: 'Удаление финансовых планов',
						name: FinancialPlanning.DeleteFinancialPlan,
					},
				],
			},
			{
				title: 'Бюджетирование',
				name: 'BUDGETING',
				nested: [
					{
						title: 'Формирование бюджета',
						name: FinancialPlanning.CreateBudget,
					},
					{
						title: 'Просмотр созданных бюджетов',
						name: FinancialPlanning.ViewBudget,
					},
					{
						title: 'Редактирование бюджета',
						name: FinancialPlanning.EditBudget,
					},
					{
						title: 'Утверждение бюджета',
						name: FinancialPlanning.ApproveBudget,
					},
					{
						title: 'Удаление бюджета',
						name: FinancialPlanning.DeleteBudget,
					},
				],
			},
			{
				title: 'Фонды',
				name: 'Funds',
				nested: [
					{
						title: 'Создание фонда',
						name: FinancialPlanning.CreateFund,
					},
					{
						title: 'Просмотр созданных фондов',
						name: FinancialPlanning.ViewFund,
					},
					{
						title: 'Редактирование фондов',
						name: FinancialPlanning.EditFund,
					},
					{
						title: 'Создание правил распределения финансов по фондам',
						name: FinancialPlanning.CreateRulesOfFinancialDistribution,
					},
					{
						title: 'Право доступа к перемещению д/с по фондам',
						name: FinancialPlanning.MoveFinancialBetweenFunds,
					},
					{
						title: 'Удаление фондов',
						name: FinancialPlanning.DeleteFund,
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
						name: Documents.UploadDocument,
					},
					{
						title: 'Просмотр документов',
						name: 'VIEW_DOCUMENT',
						nested: [
							{
								title: 'Своих',
								name: Documents.ViewOwnDocument,
							},
							{
								title: 'Своей группы сотрудников',
								name: Documents.ViewGroupDocument,
							},
							{
								title: 'Других сотрудников',
								name: Documents.ViewOtherDocument,
							},
						],
					},
					{
						title: 'Удаление документов',
						name: Documents.DeleteDocument,
					},
				],
			},
			{
				title: 'Работа с категориями и подкатегориями документов',
				name: 'DocumentCategoryManagement',
				nested: [
					{
						title: 'Создание категорий и подкатегорий документов',
						name: Documents.CreateCategoryOfDocument,
					},
					{
						title: 'Редактирование категорий и подкатегорий документов',
						name: Documents.EditCategoryOfDocument,
					},
					{
						title: 'Удаление категорий и подкатегорий документов',
						name: Documents.DeleteCategoryOfDocument,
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
						name: OrganizationalStructure.CreateLevelsOfOrgStructure,
					},
					{
						title: 'Установление иерархических связей между уровнями структуры',
						name: OrganizationalStructure.CreateHierarchyOfOrgStructure,
					},
					{
						title: 'Добавление сотрудников в иерархию и назначение им соответствующих должностей',
						name: OrganizationalStructure.AddUserToOrgStructure,
					},
				],
			},
			{
				title: 'Просмотр структуры и профилей сотрудников',
				name: 'ViewOrgStructure',
				nested: [
					{
						title: 'Отображение организационной структуры',
						name: OrganizationalStructure.ViewOrgStructure,
					},
					{
						title: 'Отображение сотрудников в организационной структуре',
						name: OrganizationalStructure.ViewUsersInOrgStructure,
					},
					{
						title: 'Отображение общедоступной информации в профиле сотрудников',
						name: 'VIEW_COMMON_INFO_IN_USER_PROFILE',
						nested: [
							{
								title: 'Общая информация',
								name: OrganizationalStructure.ViewCommonInfoInUserProfile,
							},
							{
								title: 'Корпоративная информация',
								name: OrganizationalStructure.ViewCorpInfoInUserProfile,
							},
							{
								title: 'Контакты',
								name: OrganizationalStructure.ViewContactInfoInUserProfile,
							},
							{
								title: 'Заявления и запросы сотрудника',
								name: OrganizationalStructure.ViewRequestInfoInUserProfile,
							}
						],
					},
					{
						title: 'Отображение sensitive-информации в профиле сотрудников',
						name: 'VIEW_SENSITIVE_INFO',
						nested: [
							{
								title: 'Общая информация',
								name: OrganizationalStructure.ViewSensitiveCommonInfoInUserProfile,
							},
							{
								title: 'Корпоративная информация',
								name: OrganizationalStructure.ViewSensitiveCorpInfoInUserProfile,
							},
							{
								title: 'Контакты',
								name: OrganizationalStructure.ViewSensitiveContactInfoInUserProfile,
							},
							{
								title: 'Заявления и запросы сотрудника',
								name: OrganizationalStructure.ViewSensitiveRequestInfoInUserProfile,
							},
							{
								title: 'Идентификационные данные',
								name: OrganizationalStructure.ViewSensitiveIdInfoInUserProfile,
							},
							{
								title: 'Образование',
								name: OrganizationalStructure.ViewSensitiveEducationInfoInUserProfile,
							},
							{
								title: 'Семейный статус',
								name: OrganizationalStructure.ViewSensitiveFamilyInfoInUserProfile,
							},
							{
								title: 'Финансовая информация',
								name: OrganizationalStructure.ViewSensitiveFinInfoInUserProfile,
							},
							{
								title: 'Трудовая и профессиональная история',
								name: OrganizationalStructure.ViewSensitiveLaborInfoInUserProfile,
							},
							{
								title: 'Дополнительная информация',
								name: OrganizationalStructure.ViewSensitiveAdditionalInfoInUserProfile,
							},
							{
								title: 'Медицинская информация',
								name: OrganizationalStructure.ViewSensitiveMedicalInfoInUserProfile,
							},
							{
								title: 'Информация о биометрических данных',
								name: OrganizationalStructure.ViewSensitiveBioInfoInUserProfile,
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
						name: OrganizationalStructure.EditLevelsOfOrgStructure,
					},
					{
						title: 'Редактирование иерархических связей структуры',
						name: OrganizationalStructure.EditHierarchyOfOrgStructure,
					},
					{
						title: 'Редактирование сотрудников и их должностей в структуре',
						name: OrganizationalStructure.EditUsersInOrgStructure,
					},
				],
			},
			{
				title: 'Удаление структуры',
				name: 'DeleteOrgStructure',
				nested: [
					{
						title: 'Удаление уровней структуры',
						name: OrganizationalStructure.DeleteLevelsOfOrgStructure,
					},
					{
						title: 'Удаление иерархических связей между уровнями структуры',
						name: OrganizationalStructure.DeleteHierarchyOfOrgStructure,
					},
					{
						title: 'Удаление сотрудников из иерархии и удаление их должностей',
						name: OrganizationalStructure.DeleteUsersFromOrgStructure,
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
						name: BusinessProcess.CreateRoutesStatusesStagesOfBusinessProcess,
					},
					{
						title: 'Редактирование маршрутов, статусов и этапов бизнес-процесса',
						name: BusinessProcess.EditRoutesStatusesStagesOfBusinessProcess,
					},
					{
						title: 'Удаление маршрутов, статусов и этапов бизнес-процесса',
						name: BusinessProcess.DeleteRoutesStatusesStagesOfBusinessProcess,
					},
				],
			},
			{
				title: 'Шаблоны бизнес-процессов',
				name: 'BusinessProcessTemplates',
				nested: [
					{
						title: 'Создание шаблонов бизнес-процессов',
						name: BusinessProcess.CreateTemplatesOfBusinessProcess,
					},
					{
						title: 'Право доступа к шаблонам бизнес-процессов',
						name: BusinessProcess.AccessAuthoritiesToTemplateOfBusinessProcess,
					},
					{
						title: 'Редактирование шаблонов бизнес-процессов',
						name: BusinessProcess.EditTemplatesOfBusinessProcess,
					},
					{
						title: 'Удаление шаблонов бизнес-процессов',
						name: BusinessProcess.DeleteTemplatesOfBusinessProcess,
					},
				],
			},
			{
				title: 'Работа с задачами в рамках бизнес-процесса',
				name: 'TasksInBusinessProcesses',
				nested: [
					{
						title: 'Создание задачи',
						name: BusinessProcess.CreateTaskOfBusinessProcess,
					},
					{
						title: 'Редактирование задачи',
						name: BusinessProcess.EditTaskOfBusinessProcess,
					},
					{
						title: 'Право выносить решение и оставлять комментарий у задачи',
						name: BusinessProcess.LeaveCommentOnTaskOfBusinessProcess,
					},
					{
						title: 'Право переназначения ответственного за выполнение задачи',
						name: BusinessProcess.ReassignTaskOfBusinessProcess,
					},
					{
						title: 'Право назначения приоритета у задачи',
						name: BusinessProcess.AssignTaskPriorityOfBusinessProcess,
					},
					{
						title: 'Право продления срока выполнения задачи',
						name: BusinessProcess.ExtendTaskTimeOfBusinessProcess,
					},
					{
						title: 'Закрытие задачи',
						name: BusinessProcess.CloseTaskOfBusinessProcess,
					},
					{
						title: 'Удаление задачи',
						name: BusinessProcess.DeleteTaskOfBusinessProcess,
					},
				],
			},
			{
				title: 'Просмотр задач и бизнес-процессов',
				name: 'ViewTasksAndProcesses',
				nested: [
					{
						title: 'Просмотр текущего состояния и статуса выполнения задач самостоятельно созданного бизнес-процесса',
						name: BusinessProcess.ViewOwnTaskStatusOfBusinessProc,
					},
					{
						title: 'Просмотр текущего состояния и статуса выполнения задач бизнес-процессов своей группы сотрудников',
						name: BusinessProcess.ViewGroupTaskStatusOfBusinessProc,
					},
					{
						title: 'Просмотр текущего состояния и статуса выполнения задач бизнес-процессов других сотрудников',
						name: BusinessProcess.ViewTaskStatusOfBusinessProc,
					},
				],
			},
		],
	},
];
import {
  BusinessProcesses,
  Communications,
  Documents,
  FinancialPlanning,
  OrganizationalStructure,
  Projects,
} from './types/permissionsSet';

export const permissionsData = [
  {
    title: 'Организационная структура',
    name: 'OrganizationalStructure',
    nested: [
      {
        title: 'Управление пользователями',
        name: 'UserManagement',
        nested: [
          {
            title: 'Приглашение пользователей',
            name: OrganizationalStructure.InviteUsers,
          },
          {
            title: 'Редактирование карточки сотрудника',
            name: OrganizationalStructure.EditEmployeeCard,
          },
          {
            title: 'Удаление пользователей из системы',
            name: OrganizationalStructure.DeleteUsers,
          },
        ],
      },
      {
        title: 'Назначение ролей и прав доступа',
        name: 'AssigningRolesAndPermissions',
        nested: [
          {
            title: 'Создание ролей',
            name: OrganizationalStructure.CreatingRoles,
          },
          {
            title: 'Редактирование ролей и прав ролей',
            name: OrganizationalStructure.EditingRolesAndRolesPermissions,
          },
          {
            title: 'Удаление ролей',
            name: OrganizationalStructure.DeletingRoles,
          },
        ],
      },
      {
        title: 'Просмотр структуры и профилей сотрудников',
        name: 'ViewOrgStructureAndProfiles',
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
            title: 'Отображение общедоступной информации в карточке сотрудника',
            name: 'DisplayPublicInfoInEmployeeCard',
            nested: [
              {
                title: 'Общая информация',
                name: OrganizationalStructure.GeneralInformation,
              },
              {
                title: 'Идентификационные данные',
                name: OrganizationalStructure.IdentificationData,
              },
              {
                title: 'Корпоративная информация',
                name: OrganizationalStructure.CorporateInformation,
              },
              {
                title: 'Контакты',
                name: OrganizationalStructure.Contacts,
              },
              {
                title: 'Заявления и запросы сотрудника',
                name: OrganizationalStructure.EmployeeRequestsAndInquiries,
              },
              {
                title: 'Образование',
                name: OrganizationalStructure.Education,
              },
              {
                title: 'Семейный статус',
                name: OrganizationalStructure.MaritalStatus,
              },
              {
                title: 'Финансовая информация',
                name: OrganizationalStructure.FinancialInformation,
              },
              {
                title: 'Трудовая и профессиональная история',
                name: OrganizationalStructure.EmploymentAndProfessionalHistory,
              },
            ],
          },
        ],
      },
      {
        title: 'Управление структурой',
        name: OrganizationalStructure.StructureManagement,
        nested: [
          {
            title: 'Создание уровня структуры',
            name: OrganizationalStructure.CreateStructureLevel,
          },
          {
            title: 'Редактирование уровня структуры',
            name: OrganizationalStructure.EditStructureLevel,
          },
          {
            title: 'Удаление уровня структуры',
            name: OrganizationalStructure.DeleteStructureLevel,
          },
        ],
      },
      {
        title: 'Управление иерархическими связями структуры',
        name: 'ManageHierarchicalLinks',
        nested: [
          {
            title: 'Установление иерархических связей структуры',
            name: OrganizationalStructure.CreateLevelsOfOrgStructure,
          },
          {
            title: 'Удаление иерархических связей структуры',
            name: OrganizationalStructure.CreateHierarchyOfOrgStructure,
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
        name: 'CreateCommunications',
        nested: [
          {
            title: 'Себе(необходима возможность определять к каким конкретно шаблонам дается доступ)',
            name: Communications.CreateOwnCommunication,
          },
          {
            title: 'Своей группе сотрудников',
            name: Communications.CreateGroupCommunication,
          },
          {
            title: 'Другим сотрудникам',
            name: Communications.CreateAnyCommunication,
          },
        ],
      },
      {
        title: 'Просмотр созданных и полученных коммуникаций',
        name: 'ViewCommunications',
        nested: [
          {
            title: 'Своих',
            name: Communications.ViewOwnCommunication,
          },
          {
            title: 'Своей группы сотрудников',
            name: Communications.ViewGroupCommunication,
          },
          {
            title: 'Других сотрудников',
            name: Communications.ViewAnyCommunication,
          },
        ],
      },
      {
        title: 'Редактирование созданных коммуникаций',
        name: 'EditCommunications',
        nested: [
          {
            title: 'Своих',
            name: Communications.EditOwnCommunication,
          },
          {
            title: 'Своей группы сотрудников',
            name: Communications.EditGroupCommunication,
          },
          {
            title: 'Других сотрудников',
            name: Communications.EditAnyCommunication,
          },
        ],
      },
      {
        title: 'Удаление созданных коммуникаций',
        name: 'DeleteCommunications',
        nested: [
          {
            title: 'Своих',
            name: Communications.DeleteOwnCommunication,
          },
          {
            title: 'Своей группы сотрудников',
            name: Communications.DeleteGroupCommunication,
          },
          {
            title: 'Других сотрудников',
            name: Communications.DeleteAnyCommunication,
          },
        ],
      },
      {
        title: 'Управление настройками модуля коммуникаций',
        name: 'ManageCommunicationsSettings',
        nested: [
          {
            title: 'Создание шаблонов',
            name: Communications.CreateTemplate,
          },
          {
            title: 'Права доступа к созданным шаблонам',
            name: Communications.AccessAuthoritiesToTemplate,
          },
          {
            title: 'Редактирование шаблонов',
            name: Communications.EditTemplate,
          },
          {
            title: 'Удаление шаблонов',
            name: Communications.DeleteTemplate,
          },
        ],
      },
      {
        title: 'Отчеты и статистика по коммуникациям',
        name: 'ViewCommunicationStats',
        nested: [
          {
            title: 'Просмотр отчетов и статистики по своей группе',
            name: Communications.ViewGroupCommunicationStats,
          },
          {
            title: 'Просмотр отчетов и статистики других сотрудников',
            name: Communications.ViewCommunicationStats,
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
        title: 'Управление бизнес процессами',
        name: 'BusinessProcessManagement',
        nested: [
          {
            title: 'Создание бизнес-процессов',
            name: BusinessProcesses.CreateBusinessProcesses,
          },
          {
            title: 'Редактирование бизнес-процессов',
            name: BusinessProcesses.EditBusinessProcesses,
          },
          {
            title: 'Удаление бизнес-процессов',
            name: BusinessProcesses.DeleteBusinessProcesses,
          },
        ],
      },
      {
        title: 'Работа с задачами в рамках бизнес-процессов',
        name: 'TaskManagementInBusinessProcesses',
        nested: [
          {
            title: 'Создание задачи',
            name: BusinessProcesses.CreateTask,
          },
          {
            title: 'Редактирование задачи',
            name: BusinessProcesses.EditTask,
          },
          {
            title: 'Право продления срока выполнения задачи',
            name: BusinessProcesses.ExtendTaskDeadlinePermission,
          },
          {
            title: 'Удаление задачи',
            name: BusinessProcesses.DeleteTask,
          },
        ],
      },
      {
        title: 'Просмотр задач и бизнес-процессов',
        name: 'ViewTasksAndProcesses',
        nested: [
          {
            title: 'Просмотр текущего состояния и статуса выполнения задач самостоятельно созданного бизнес-процесса',
            name: BusinessProcesses.ViewOwnTaskStatusOfBusinessProc,
          },
          {
            title: 'Просмотр текущего состояния и статуса выполнения задач бизнес-процессов своей группы сотрудников',
            name: BusinessProcesses.ViewGroupTaskStatusOfBusinessProc,
          },
          {
            title: 'Просмотр текущего состояния и статуса выполнения задач бизнес-процессов других сотрудников',
            name: BusinessProcesses.ViewTaskStatusOfBusinessProc,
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
            name: Projects.CreateGroupProject,
          },
          {
            title: 'Другим сотрудникам',
            name: Projects.CreateProject,
          },
        ],
      },
      {
        title: 'Просмотр информации о проектах',
        name: 'ViewProjects',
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
        name: 'EditProjects',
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
        name: 'DeleteProjects',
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
        name: 'ManageProjectStatuses',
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
    ],
  },
  {
    title: 'Финансовое планирование',
    name: 'FinancialPlanning',
    nested: [
      {
        title: 'Финансовое планирование',
        name: 'FinancialPlanning',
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
        name: 'Budgeting',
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
      },
    ],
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
      },
    ],
  },
];

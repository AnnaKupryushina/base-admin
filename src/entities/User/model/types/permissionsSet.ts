export enum OrganizationalStructure {
	StructureManagement = 'STRUCTURE_MANAGEMENT',
	InviteUsers = 'INVITE_USERS',
	EditEmployeeCard = 'EDIT_EMPLOYEE_CARD',
	DeleteUsers = 'DELETE_USERS',
	CreatingRoles = 'CREATING_ROLES',
	EditingRolesAndRolesPermissions = 'EDITING_ROLES_AND_ROLES_PERMISSIONS',
	DeletingRoles = 'DELETING_ROLES',
	ViewOrgStructure = 'VIEW_ORG_STRUCTURE',
	ViewUsersInOrgStructure = 'VIEW_USERS_IN_ORG_STRUCTURE',
	GeneralInformation = 'GENERAL_INFORMATION',
	IdentificationData = 'IDENTIFICATION_DATA',
	CorporateInformation = 'CORPORATE_INFORMATION',
	Contacts = 'CONTACTS',
	EmployeeRequestsAndInquiries = 'EMPLOYEE_REQUESTS_AND_INQUIRIES',
	Education = 'EDUCATION',
	MaritalStatus = 'MARITAL_STATUS',
	FinancialInformation = 'FINANCIAL_INFORMATION',
	EmploymentAndProfessionalHistory = 'EMPLOYMENT_AND_PROFESSIONAL_HISTORY',
	CreateStructureLevel = 'CREATE_STRUCTURE_LEVEL',
	EditStructureLevel = 'EDIT_STRUCTURE_LEVEL',
	DeleteStructureLevel = 'DELETE_STRUCTURE_LEVEL',
	CreateLevelsOfOrgStructure = 'CREATE_LEVELS_OF_ORG_STRUCTURE',
	CreateHierarchyOfOrgStructure = 'CREATE_HIERARCHY_OF_ORG_STRUCTURE',
	DeleteHierarchyOfOrgStructure = 'DELETE_HIERARCHY_OF_ORG_STRUCTURE'
}

export enum Communications {
	CreateOwnCommunication = 'CREATE_OWN_COMMUNICATION',
	CreateGroupCommunication = 'CREATE_GROUP_COMMUNICATION',
	CreateAnyCommunication = 'CREATE_ANY_COMMUNICATION',
	ViewOwnCommunication = 'VIEW_OWN_COMMUNICATION',
	ViewGroupCommunication = 'VIEW_GROUP_COMMUNICATION',
	ViewAnyCommunication = 'VIEW_ANY_COMMUNICATION',
	EditOwnCommunication = 'EDIT_OWN_COMMUNICATION',
	EditGroupCommunication = 'EDIT_GROUP_COMMUNICATION',
	EditAnyCommunication = 'EDIT_ANY_COMMUNICATION',
	DeleteOwnCommunication = 'DELETE_OWN_COMMUNICATION',
	DeleteGroupCommunication = 'DELETE_GROUP_COMMUNICATION',
	DeleteAnyCommunication = 'DELETE_ANY_COMMUNICATION',
	CreateTemplate = 'CREATE_TEMPLATE',
	AccessAuthoritiesToTemplate = 'ACCESS_AUTHORITIES_TO_TEMPLATE',
	EditTemplate = 'EDIT_TEMPLATE',
	DeleteTemplate = 'DELETE_TEMPLATE',
	ViewGroupCommunicationStats = 'VIEW_GROUP_COMMUNICATION_STATS',
	ViewCommunicationStats = 'VIEW_COMMUNICATION_STATS'
}

export enum BusinessProcesses {
	CreateBusinessProcesses = 'CREATE_BUSINESS_PROCESSES',
	EditBusinessProcesses = 'EDIT_BUSINESS_PROCESSES',
	DeleteBusinessProcesses = 'DELETE_BUSINESS_PROCESSES',
	CreateTask = 'CREATE_TASK',
	EditTask = 'EDIT_TASK',
	ExtendTaskDeadlinePermission = 'EXTEND_TASK_DEADLINE_PERMISSION',
	DeleteTask = 'DELETE_TASK',
	ViewOwnTaskStatusOfBusinessProc = 'VIEW_OWN_TASK_STATUS_OF_BUSINESS_PROC',
	ViewGroupTaskStatusOfBusinessProc = 'VIEW_GROUP_TASK_STATUS_OF_BUSINESS_PROC',
	ViewTaskStatusOfBusinessProc = 'VIEW_TASK_STATUS_OF_BUSINESS_PROC'
}

export enum Projects {
	CreateGroupProject = 'CREATE_GROUP_PROJECT',
	CreateProject = 'CREATE_PROJECT',
	ViewGroupProject = 'VIEW_GROUP_PROJECT',
	ViewProject = 'VIEW_PROJECT',
	EditGroupProject = 'EDIT_GROUP_PROJECT',
	EditProject = 'EDIT_PROJECT',
	DeleteGroupProject = 'DELETE_GROUP_PROJECT',
	DeleteProject = 'DELETE_PROJECT',
	ManageGroupProjectStatus = 'MANAGE_GROUP_PROJECT_STATUS',
	ManageProjectStatus = 'MANAGE_PROJECT_STATUS'
}

export enum FinancialPlanning {
	CreateFinancialPlan = 'CREATE_FINANCIAL_PLAN',
	ViewFinancialPlan = 'VIEW_FINANCIAL_PLAN',
	EditFinancialPlan = 'EDIT_FINANCIAL_PLAN',
	ApproveFinancialPlan = 'APPROVE_FINANCIAL_PLAN',
	DeleteFinancialPlan = 'DELETE_FINANCIAL_PLAN',
	CreateBudget = 'CREATE_BUDGET',
	ViewBudget = 'VIEW_BUDGET',
	EditBudget = 'EDIT_BUDGET',
	ApproveBudget = 'APPROVE_BUDGET',
	DeleteBudget = 'DELETE_BUDGET',
	CreateFund = 'CREATE_FUND',
	ViewFund = 'VIEW_FUND',
	EditFund = 'EDIT_FUND',
	CreateRulesOfFinancialDistribution = 'CREATE_RULES_OF_FINANCIAL_DISTRIBUTION',
	MoveFinancialBetweenFunds = 'MOVE_FINANCIAL_BETWEEN_FUNDS',
	DeleteFund = 'DELETE_FUND'
}

export enum Documents {
	UploadDocument = 'UPLOAD_DOCUMENT',
	ViewOwnDocument = 'VIEW_OWN_DOCUMENT',
	ViewGroupDocument = 'VIEW_GROUP_DOCUMENT',
	ViewOtherDocument = 'VIEW_OTHER_DOCUMENT',
	DeleteDocument = 'DELETE_DOCUMENT',
	CreateCategoryOfDocument = 'CREATE_CATEGORY_OF_DOCUMENT',
	EditCategoryOfDocument = 'EDIT_CATEGORY_OF_DOCUMENT',
	DeleteCategoryOfDocument = 'DELETE_CATEGORY_OF_DOCUMENT'
}

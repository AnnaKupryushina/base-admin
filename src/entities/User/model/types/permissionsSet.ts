export enum Administration {
	ManageUsers = 'MANAGE_USERS',
	CreateUser = 'CREATE_USER',
	EditUser = 'EDIT_USER',
	DeleteUser = 'DELETE_USER',

	CreateRole = 'CREATE_ROLE',
	EditRole = 'EDIT_ROLE',
	EditRoleAuthorities = 'EDIT_ROLE_AUTHORITIES',
	DeleteRole = 'DELETE_ROLE',
}

export enum Communications {
	CreateOwnCommunication = 'CREATE_OWN_COMM',
	CreateGroupCommunication = 'CREATE_GROUP_COMM',
	CreateAnyCommunication = 'CREATE_ANY_COMM',

	ViewOwnCommunication = 'VIEW_OWN_COMM',
	ViewGroupCommunication = 'VIEW_GROUP_COMM',
	ViewAnyCommunication = 'VIEW_ANY_COMM',

	SetCommunicationStatus = 'SET_COMM_STATUS',
	AddCommentToCommunication = 'ADD_COMMENT_TO_COMM',

	EditOwnCommunication = 'EDIT_OWN_COMM',
	EditGroupCommunication = 'EDIT_GROUP_COMM',
	EditAnyCommunication = 'EDIT_ANY_COMM',

	DeleteOwnCommunication = 'DELETE_OWN_COMM',
	DeleteGroupCommunication = 'DELETE_GROUP_COMM',
	DeleteAnyCommunication = 'DELETE_ANY_COMM',

	CreateTemplate = 'CREATE_TEMPLATE',
	AccessAuthoritiesToTemplate = 'ACCESS_AUTHORITIES_TO_TEMPLATE',
	EditTemplate = 'EDIT_TEMPLATE',
	DeleteTemplate = 'DELETE_TEMPLATE',

	ViewGroupCommunicationStats = 'VIEW_GROUP_COMM_STATS',
	ViewCommunicationStats = 'VIEW_COMM_STATS',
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
	ManageProjectStatus = 'MANAGE_PROJECT_STATUS',

	ManageGroupProject = 'MANAGE_GROUP_PROJECT',
	ManageProject = 'MANAGE_PROJECT',
}

export enum FinancialPlanning {
	CreateFinancialPlan = 'CREATE_FIN_PLAN',
	ViewFinancialPlan = 'VIEW_FIN_PLAN',
	EditFinancialPlan = 'EDIT_FIN_PLAN',
	ApproveFinancialPlan = 'APPROVE_FIN_PLAN',
	DeleteFinancialPlan = 'DELETE_FIN_PLAN',

	CreateBudget = 'CREATE_BUDGET',
	ViewBudget = 'VIEW_BUDGET',
	EditBudget = 'EDIT_BUDGET',
	ApproveBudget = 'APPROVE_BUDGET',
	DeleteBudget = 'DELETE_BUDGET',

	CreateFund = 'CREATE_FUND',
	ViewFund = 'VIEW_FUND',
	EditFund = 'EDIT_FUND',
	CreateRulesOfFinancialDistribution = 'CREATE_RULES_OF_FIN_DISTRIBUTION',
	MoveFinancialBetweenFunds = 'MOVE_FIN_BETWEEN_FUNDS',
	DeleteFund = 'DELETE_FUND',
}

export enum Documents {
	UploadDocument = 'UPLOAD_DOCUMENT',
	ViewOwnDocument = 'VIEW_OWN_DOCUMENT',
	ViewGroupDocument = 'VIEW_GROUP_DOCUMENT',
	ViewOtherDocument = 'VIEW_DOCUMENT',
	DeleteDocument = 'DELETE_DOCUMENT',

	CreateCategoryOfDocument = 'CREATE_CATEGORY_OF_DOCUMENT',
	EditCategoryOfDocument = 'EDIT_CATEGORY_OF_DOCUMENT',
	DeleteCategoryOfDocument = 'DELETE_CATEGORY_OF_DOCUMENT',
}

export enum OrganizationalStructure {
	CreateLevelsOfOrgStructure = 'CREATE_LEVELS_OF_ORG_STRUCTURE',
	CreateHierarchyOfOrgStructure = 'CREATE_HIERARCHY_OF_ORG_STRUCTURE',
	AddUserToOrgStructure = 'ADD_USER_TO_ORG_STRUCTURE',

	ViewOrgStructure = 'VIEW_ORG_STRUCTURE',
	ViewUsersInOrgStructure = 'VIEW_USERS_IN_ORG_STRUCTURE',

	ViewCommonInfoInUserProfile = 'VIEW_COMMON_INFO_IN_USER_PROFILE',
	ViewCorpInfoInUserProfile = 'VIEW_CORP_INFO_IN_USER_PROFILE',
	ViewContactInfoInUserProfile = 'VIEW_CONTACT_INFO_IN_USER_PROFILE',
	ViewRequestInfoInUserProfile = 'VIEW_REQUEST_INFO_IN_USER_PROFILE',

	ViewSensitiveCommonInfoInUserProfile = 'VIEW_SENS_COMMON_INFO_IN_USER_PROFILE',
	ViewSensitiveCorpInfoInUserProfile = 'VIEW_SENS_CORP_INFO_IN_USER_PROFILE',
	ViewSensitiveContactInfoInUserProfile = 'VIEW_SENS_CONTACT_INFO_IN_USER_PROFILE',
	ViewSensitiveRequestInfoInUserProfile = 'VIEW_SENS_REQUEST_INFO_IN_USER_PROFILE',
	ViewSensitiveIdInfoInUserProfile = 'VIEW_SENS_ID_INFO_IN_USER_PROFILE',
	ViewSensitiveEducationInfoInUserProfile = 'VIEW_SENS_EDUCATION_INFO_IN_USER_PROFILE',
	ViewSensitiveFamilyInfoInUserProfile = 'VIEW_SENS_FAMILY_INFO_IN_USER_PROFILE',
	ViewSensitiveFinInfoInUserProfile = 'VIEW_SENS_FIN_INFO_IN_USER_PROFILE',
	ViewSensitiveLaborInfoInUserProfile = 'VIEW_SENS_LABOR_INFO_IN_USER_PROFILE',
	ViewSensitiveAdditionalInfoInUserProfile = 'VIEW_SENS_ADDITIONAL_INFO_IN_USER_PROFILE',
	ViewSensitiveMedicalInfoInUserProfile = 'VIEW_SENS_MEDICAL_INFO_IN_USER_PROFILE',
	ViewSensitiveBioInfoInUserProfile = 'VIEW_SENS_BIO_INFO_IN_USER_PROFILE',

	EditLevelsOfOrgStructure = 'EDIT_LEVELS_OF_ORG_STRUCTURE',
	EditHierarchyOfOrgStructure = 'EDIT_HIERARCHY_OF_ORG_STRUCTURE',
	EditUsersInOrgStructure = 'EDIT_USERS_IN_ORG_STRUCTURE',

	DeleteLevelsOfOrgStructure = 'DELETE_LEVELS_OF_ORG_STRUCTURE',
	DeleteHierarchyOfOrgStructure = 'DELETE_HIERARCHY_OF_ORG_STRUCTURE',
	DeleteUsersFromOrgStructure = 'DELETE_USERS_FROM_ORG_STRUCTURE',
}

export enum BusinessProcessPermissions {
	CreateRoutesStatusesStagesOfBusinessProcess = 'CREATE_ROUTES_STATUSES_STAGES_OF_BUSINESS_PROC',
	EditRoutesStatusesStagesOfBusinessProcess = 'EDIT_ROUTES_STATUSES_STAGES_OF_BUSINESS_PROC',
	DeleteRoutesStatusesStagesOfBusinessProcess = 'DELETE_ROUTES_STATUSES_STAGES_OF_BUSINESS_PROC',

	CreateTemplatesOfBusinessProcess = 'CREATE_TEMPLATES_OF_BUSINESS_PROC',
	AccessAuthoritiesToTemplateOfBusinessProcess = 'ACCESS_AUTHORITIES_TO_TEMPLATE_OF_BUSINESS_PROC',
	EditTemplatesOfBusinessProcess = 'EDIT_TEMPLATES_OF_BUSINESS_PROC',
	DeleteTemplatesOfBusinessProcess = 'DELETE_TEMPLATES_OF_BUSINESS_PROC',

	CreateTaskOfBusinessProcess = 'CREATE_TASK_OF_BUSINESS_PROC',
	EditTaskOfBusinessProcess = 'EDIT_TASK_OF_BUSINESS_PROC',
	LeaveCommentOnTaskOfBusinessProcess = 'LEFT_COMMENT_ON_TASK_OF_BUSINESS_PROC',
	ReassignTaskOfBusinessProcess = 'REASSIGN_TASK_OF_BUSINESS_PROC',
	AssignTaskPriorityOfBusinessProcess = 'ASSIGN_TASK_PRIORITY_OF_BUSINESS_PROC',
	ExtendTaskTimeOfBusinessProcess = 'EXTEND_TASK_TIME_OF_BUSINESS_PROC',
	CloseTaskOfBusinessProcess = 'CLOSE_TASK_OF_BUSINESS_PROC',
	DeleteTaskOfBusinessProcess = 'DELETE_TASK_OF_BUSINESS_PROC',

	ViewOwnTaskStatusOfBusinessProc = 'VIEW_OWN_TASK_STATUS_OF_BUSINESS_PROC',
	ViewGroupTaskStatusOfBusinessProc = 'VIEW_GROUP_TASK_STATUS_OF_BUSINESS_PROC',
	ViewTaskStatusOfBusinessProc = 'VIEW_TASK_STATUS_OF_BUSINESS_PROC',
}


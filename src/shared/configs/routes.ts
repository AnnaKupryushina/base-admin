import { lazy, ComponentType } from 'react';

export enum Route {
	Main = '',
	NotFound = '*',
	Templates = 'templates',
	Template = ':templateId',
	TemplateComponents = 'components',
	BusinessProcesses = 'business',
	Profile = 'profile',
	Settings = 'settings',
	PermissionsPage = 'permissions'
}

export interface Module {
	path: Route;
	component: ComponentType;
	nestedRoutes?: Module[];
}

const Main = lazy(() => import('pages/Main'));
const NotFound = lazy(() => import('pages/NotFound'));
const TemplatesPage = lazy(() => import('pages/TemplatesPage'));
const TemplatePage = lazy(() => import('pages/TemplatePage'));
const TemplateComponentsPage = lazy(() => import('pages/TemplateComponentsPage'));
const ProfilePage = lazy(() => import('pages/Profile'));
const SettingsPage = lazy(() => import('pages/Settings'));
const BusinessProcessPage = lazy(() => import('pages/BusinessProcessPage'));
const PermissionsPage = lazy(() => import('pages/PermissionsPage'));

export const routes: Module[] = [
	{ path: Route.Main, component: Main },
	{ path: Route.Templates, component: TemplatesPage, nestedRoutes: [
		{ path: Route.Template, component: TemplatePage },
		{ path: Route.TemplateComponents, component: TemplateComponentsPage },
	]},
	{ path: Route.BusinessProcesses, component: BusinessProcessPage },
	{ path: Route.Profile, component: ProfilePage },
	{ path: Route.Settings, component: SettingsPage },
	{ path: Route.PermissionsPage, component: PermissionsPage },
	{ path: Route.NotFound, component: NotFound },
];

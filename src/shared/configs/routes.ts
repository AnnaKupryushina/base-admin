import { lazy, ComponentType } from 'react';

export enum Route {
    Main = '',
    NotFound = '*',
    Templates = 'templates',
    Template = 'templates/:id',
    BusinessProcesses = 'business',
    Profile = 'profile',
    Settings = 'settings',
}

export interface Module {
    path: string;
    component: ComponentType;
}

const Main = lazy(() => import('pages/Main'));
const NotFound = lazy(() => import('pages/NotFound'));
const TemplatesPage = lazy(() => import('pages/TemplatesPage'));
const TemplatePage = lazy(() => import('pages/TemplatePage'));
const ProfilePage = lazy(() => import('pages/Profile'));
const SettingsPage = lazy(() => import('pages/Settings'));
const BusinessProcessPage = lazy(() => import('pages/BusinessProcessPage'));


export const routes: Module[] = [
	{ path: Route.Main, component: Main },
	{ path: Route.NotFound, component: NotFound },
	{ path: Route.Templates, component: TemplatesPage },
	{ path: Route.Template, component: TemplatePage },
	{ path: Route.BusinessProcesses, component: BusinessProcessPage },
	{ path: Route.Profile, component: ProfilePage },
	{ path: Route.Settings, component: SettingsPage },
];

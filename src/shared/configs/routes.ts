import { lazy, ComponentType } from 'react';

export enum Route {
    Main = 'main',
    NotFound = '*',
    Templates = 'templates',
    Template = 'templates/:id',
    Profile = 'profile',
    Settings = 'settings',
}

// export const RoutePath: Record<Route, string> = {
//     [Route.Main]: '',
//     [Route.NotFound]: '*',
// };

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

export const routes: Module[] = [
	{ path: Route.Main, component: Main },
	{ path: Route.NotFound, component: NotFound },
	{ path: Route.Templates, component: TemplatesPage },
	{ path: Route.Template, component: TemplatePage },
	{ path: Route.Profile, component: ProfilePage },
	{ path: Route.Settings, component: SettingsPage },
];

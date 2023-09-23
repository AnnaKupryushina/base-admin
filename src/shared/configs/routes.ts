import { lazy, ComponentType } from 'react';

export enum Route {
    Main = 'main',
    NotFound = '*',
    TemplatesPage = 'templates',
    TemplatePage = 'templates/:id',
    ProfilePage = 'profile',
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

export const routes: Module[] = [
	{ path: Route.Main, component: Main },
	{ path: Route.NotFound, component: NotFound },
	{ path: Route.TemplatesPage, component: TemplatesPage },
	{ path: Route.TemplatePage, component: TemplatePage },
	{ path: Route.ProfilePage, component: ProfilePage },
];

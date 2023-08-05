import { lazy, ComponentType } from 'react';

export enum Route {
    Main = 'main',
    NotFound = '*',
};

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

export const routes: Module[] = [
    { path: Route.Main, component: Main },
    { path: Route.NotFound, component: NotFound },
];

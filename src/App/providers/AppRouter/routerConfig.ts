import { lazy, ComponentType } from 'react';

import { Route } from '../../../shared/configs/routes';

export interface Module {
    path: Route;
    component: ComponentType;
}

const Main = lazy(() => import('../../../pages/Main'));
const Page1 = lazy(() => import('../../../pages/Page1'));
const NotFound = lazy(() => import('../../../pages/NotFound'));

export const routes: Module[] = [
    { path: Route.Main, component: Main },
    { path: Route.Page1, component: Page1 },
    { path: Route.NotFound, component: NotFound },
];

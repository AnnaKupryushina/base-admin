import { lazy, ComponentType } from 'react';

//import { NotFound } from 'pages/NotFound';
import { Route } from '../../../shared/configs/routes';

export interface Module {
    path: Route;
    component: ComponentType;
}

const Main = lazy(() => import('../../../pages/Main'));
const Page1 = lazy(() => import('../../../pages/Page1'));

export const routes: Module[] = [
    { path: Route.Main, component: Main },
    { path: Route.Page1, component: Page1 },
];

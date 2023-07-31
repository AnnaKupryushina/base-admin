import { Suspense } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';

import { Loader } from '../../../shared/components/Loader';

import { routes } from './routerConfig';
import { Container } from './Container/Container';

export const AppRouter = () => {
    return (
        <BrowserRouter>
            <Suspense fallback={<Loader />}>
                <Routes>
                    <Route element={<Container />}> 
                        {routes.map(route => (
                            <Route
                                key={route.path}
                                path={route.path}
                                element={<route.component />}
                            />
                        ))}
                    </Route>
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
};

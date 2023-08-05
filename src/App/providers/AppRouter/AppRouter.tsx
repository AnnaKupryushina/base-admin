import { Suspense } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';

import { Loader } from 'shared/components/Loader';
import { Container } from 'widgets/Container';

import { routes } from './routerConfig';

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

import { Suspense } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';

//import { Loader } from 'shared/components';
//import { NotFoundFallback } from 'pages/Not-found-fallback';

import { routes } from './routerConfig';

export const AppRouter = () => {
    return (
        <BrowserRouter>
            <Suspense //fallback={<Loader />}
            >
                <Routes>
                    {routes.map(route => (
                        <Route
                            key={route.path}
                            path={route.path}
                            element={<route.component />}
                        />
                    ))}
                    {/* <Route path="*" element={<NotFoundFallback />} /> */}
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
};

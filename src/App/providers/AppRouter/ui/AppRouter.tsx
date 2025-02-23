import { Suspense, Fragment, lazy } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';

import { routes } from 'shared/configs/routes';
import { Loader } from 'shared/ui/Loader';
// import { useData } from 'shared/api/useData';
// import { User, userActions } from 'entities/User';
import { Container } from 'layouts/User';
import { RequireAuth } from 'features/Authorization/ui/RequireAuth';
import { authConfig } from 'features/Authorization/model/authConfig';
import { Chat } from 'widgets/chat/Chat';

const NotFound = lazy(() => import('pages/NotFound'));
const AuthRoute = lazy(() => import('features/Authorization/ui/AuthRoute'));

export const AppRouter = () => {
  //useData<User>(userActions.initAuthData());

  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path={'/chat'} element={<Chat />} /> */}
        <Route element={<Container />}>
          {routes.map(route => (
            <Route
              key={route.path}
              path={route.path}
              element={
                !route.nestedRoutes && (
                  <Suspense fallback={<Loader />}>
                    <RequireAuth>
                      <route.component />
                    </RequireAuth>
                  </Suspense>
                )
              }>
              {/* {route.nestedRoutes && <NestedRoutes nestedRoutes={route.nestedRoutes} route={route}/>} */}
              {route.nestedRoutes?.map((nestedRoute, i) => (
                <Fragment key={i}>
                  {i === 0 && (
                    <Route
                      key={`${route.path}_${nestedRoute.path}`}
                      index
                      element={
                        <Suspense fallback={<Loader />}>
                          <RequireAuth>
                            <route.component />
                          </RequireAuth>
                        </Suspense>
                      }
                    />
                  )}
                  <Route
                    key={nestedRoute.path}
                    path={nestedRoute.path}
                    element={
                      <Suspense fallback={<Loader />}>
                        <RequireAuth>
                          <nestedRoute.component />
                        </RequireAuth>
                      </Suspense>
                    }
                  />
                </Fragment>
              ))}
            </Route>
          ))}
        </Route>
        <Route
          path={authConfig.REDIRECT_URI_RELATIVE}
          element={
            <Suspense fallback={<Loader />}>
              <AuthRoute />
            </Suspense>
          }
        />
        <Route path={'*'} element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

// const NestedRoutes = ({ nestedRoutes, route }: { nestedRoutes: Module[], route: Module }) => {
// 	return (
// 		<Fragment key={route.path}>
// 			{nestedRoutes.map((nestedRoute, i) => (
// 				<Fragment key={i}>
// 					{i === 0 && <Route key={`${route.path}_${nestedRoute.path}`} index element={<route.component />} />}
// 					<Route
// 						key={nestedRoute.path}
// 						path={nestedRoute.path}
// 						element={<nestedRoute.component />}
// 					/>
// 				</Fragment>
// 			))}
// 		</Fragment>
// 	);
// };

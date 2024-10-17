import { Suspense, Fragment, lazy } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';

import { routes } from 'shared/configs/routes';
import { Loader } from 'shared/ui/Loader';
// import { useData } from 'shared/api/useData';
// import { User, userActions } from 'entities/User';
import { Container } from 'layouts/User';
import { RequireAuth } from 'features/Authorization/ui/RequireAuth';
import { AuthRoute } from 'features/Authorization/ui/AuthRoute';
import { authConfig } from 'features/Authorization/model/authConfig';

const NotFound = lazy(() => import('pages/NotFound'));

export const AppRouter = () => {
	//useData<User>(userActions.initAuthData());

	return (
		<BrowserRouter>
			<Suspense fallback={<Loader />}>
				<Routes>
					<Route element={<RequireAuth children={<Container />} />}>
						{routes.map(route => (
					     	<Route
						 		key={route.path}
						 		path={route.path}
						 		element={!route.nestedRoutes && <route.component />}
					 		>
								{/* {route.nestedRoutes && <NestedRoutes nestedRoutes={route.nestedRoutes} route={route}/>} */}
								{route.nestedRoutes && route.nestedRoutes.map((nestedRoute, i) => (
									<Fragment key={i}>
										{i === 0 && <Route key={`${route.path}_${nestedRoute.path}`} index element={<route.component />} />}
										<Route
											key={nestedRoute.path}
											path={nestedRoute.path}
											element={<nestedRoute.component />}
										/>
									</Fragment>
								))}
							</Route>
						))}
					</Route>
					<Route
						path={authConfig.REDIRECT_URI_RELATIVE}
						element={<AuthRoute />}
					/>
					<Route path={'*'} element={<NotFound />} />
				</Routes>
			</Suspense>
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

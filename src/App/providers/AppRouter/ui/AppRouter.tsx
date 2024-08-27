import { Suspense, Fragment } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';

import { routes } from 'shared/configs/routes';
import { Loader } from 'shared/ui/Loader';
import { useData } from 'shared/api/useData';
import { User, userActions } from 'entities/User';
import { Container } from 'layouts/User';

export const AppRouter = () => {
	useData<User>(userActions.initAuthData());

	return (
		<BrowserRouter>
			<Routes>
				<Route 
					element={
						<Suspense fallback={<Loader />}>
							<Container />
						</Suspense>
					}
				>
					{routes.map(route => (
						<Route
							key={route.path}
							path={route.path}
							element={
								!route.nestedRoutes && 
									<Suspense fallback={<Loader />}>
										<route.component />
									</Suspense>
							}
						>
							{/* {route.nestedRoutes && <NestedRoutes nestedRoutes={route.nestedRoutes} route={route}/>} */}
							{route.nestedRoutes && route.nestedRoutes.map((nestedRoute, i) => (
								<Fragment key={i}>
									{i === 0 &&
										<Route
											key={`${route.path}_${nestedRoute.path}`}
											index
											element={
												<Suspense fallback={<Loader />}>
													<route.component />
												</Suspense>
											}
										/>
									}
									<Route
										key={nestedRoute.path}
										path={nestedRoute.path}
										element={
											<Suspense fallback={<Loader />}>
												<nestedRoute.component />
											</Suspense>
										}
									/>
								</Fragment>
							))}
						</Route>
					))}
				</Route>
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

import { useEffect, Suspense } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { routes } from 'shared/configs/routes';
import { Loader } from 'shared/ui/Loader';
import { userActions } from 'entities/User';
import { Container } from 'widgets/Container';

export const AppRouter = () => {
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(userActions.initAuthData());
	}, [dispatch]);

	return (
		<BrowserRouter>
			<Suspense fallback={<Loader />}>
				<Routes>
					<Route element={<Container />}>
						{routes.map(route => (
							<Route
								key={route.path}
								path={route.path}
								element={!route.nestedRoutes && <route.component />}
							>
								{route.nestedRoutes?.map((nestedRoute, i) => (
									<>
										{i === 0 && <Route index element={<route.component />} />}
										<Route
											key={nestedRoute.path}
											path={nestedRoute.path}
											element={<nestedRoute.component />}
										/>
									</>
								))}
							</Route>
						))}
					</Route>
				</Routes>
			</Suspense>
		</BrowserRouter>
	);
};

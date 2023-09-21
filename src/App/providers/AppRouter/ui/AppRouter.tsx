import { useEffect, Suspense } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { Loader } from 'shared/ui/Loader';
import { routes } from 'shared/configs/routes';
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
								element={<route.component />}
							/>
						))}
					</Route>
				</Routes>
			</Suspense>
		</BrowserRouter>
	);
};

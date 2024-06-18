import { ReactNotifications } from 'react-notifications-component';

import { AppRouter } from './providers/AppRouter/ui/AppRouter';
import { ThemeProvider } from './providers/ThemeProvider/ui/ThemeProvider';
import { ErrorBoundary } from './providers/ErrorBoundary';
import { StoreProvider } from './providers/StoreProvider';
import { BrowserRouter } from 'react-router-dom';

import 'react-notifications-component/dist/theme.css';
import withAuth from './auth/withAuth';

const ProtectedAppRouter = withAuth(AppRouter);

export const App = () => {
	return (
		 <BrowserRouter>
			<ReactNotifications />
			<StoreProvider>
				<ErrorBoundary>
					<ThemeProvider>
						<ProtectedAppRouter />
					</ThemeProvider>
				</ErrorBoundary>
			</StoreProvider>
			</BrowserRouter>
	);
};

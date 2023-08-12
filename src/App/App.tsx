import { ReactNotifications } from 'react-notifications-component';

import { AppRouter } from './providers';
import { ThemeProvider } from './providers/ThemeProvider/ui/ThemeProvider';
import { ErrorBoundary } from './providers/ErrorBoundary';

//import 'react-notifications-component/dist/theme.css';

export const App = () => {


	return (
		<>
			<ReactNotifications />
			<ErrorBoundary>
				<ThemeProvider>
					<AppRouter />
				</ThemeProvider>
			</ErrorBoundary>
		</>
	);
};

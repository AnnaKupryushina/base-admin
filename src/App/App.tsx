import { ReactNotifications } from 'react-notifications-component';

import { AppRouter } from './providers/AppRouter/ui/AppRouter';
import { ThemeProvider } from './providers/ThemeProvider/ui/ThemeProvider';
import { ErrorBoundary } from './providers/ErrorBoundary';
import { StoreProvider } from './providers/StoreProvider';

import 'react-notifications-component/dist/theme.css';

export const App = () => {
  return (
    <>
      <ReactNotifications />
      <StoreProvider>
        <ErrorBoundary>
          <ThemeProvider>
            <AppRouter />
          </ThemeProvider>
        </ErrorBoundary>
      </StoreProvider>
    </>
  );
};

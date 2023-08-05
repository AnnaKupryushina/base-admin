import { ReactNotifications } from 'react-notifications-component';

import { AppRouter } from './providers';
import { ThemeProvider } from './providers/ThemeProvider/ui/ThemeProvider';

//import 'react-notifications-component/dist/theme.css';

export const App = () => {
    return (
        <>
            <ReactNotifications />
            <ThemeProvider>
                <AppRouter />
            </ThemeProvider>
        </>
    );
};

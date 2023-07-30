//import { ReactNotifications } from 'react-notifications-component';

import { AppRouter } from './providers';

//import 'react-notifications-component/dist/theme.css';
import './App.scss';

export const App = () => {
    return (
        <div className='base-admin'>
            <AppRouter />
        </div>
    );
};

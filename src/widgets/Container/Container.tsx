import { Outlet } from 'react-router-dom';
import cn from 'classnames';

import { useTheme } from 'App/providers/ThemeProvider/ui/ThemeProvider';

import { Header } from './Header/Header';
import { Footer } from './Footer/Footer';

import './Container.scss';

export const Container = () => {
    const { theme } = useTheme();

    return (
        <div className={cn('base-admin', theme)}>
            <Header />
            <div className='base-admin__content'>
                <Outlet />
            </div>
            <Footer />
        </div>
    );
};

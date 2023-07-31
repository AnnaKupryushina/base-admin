import { Outlet } from 'react-router-dom';
import cn from 'classnames';

import { Header } from '../../../../widgets/Header/Header';
import { Footer } from '../../../../widgets/Footer';
import { useTheme } from '../../ThemeProvider/ThemeProvider';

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

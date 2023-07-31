import { Outlet } from 'react-router-dom';

import { Header } from '../../../../widgets/Header/Header';
import { Footer } from '../../../../widgets/Footer';

import './Container.scss';

export const Container = () => {
    return (
        <div className='base-admin'>
            <Header />
            <div className='base-admin__content'>
                <Outlet />
            </div>
            <Footer />
        </div>
    );
};

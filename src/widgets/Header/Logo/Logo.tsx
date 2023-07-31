import { Link } from 'react-router-dom';

import { Route } from '../../../shared/configs/routes';

import './Logo.scss';

export const Logo = () => {
    return (
        <div className='header__logo' onClick={() => {  }}>
            <Link to={Route.Main}>
                <img className='logo' src='/logo.svg' />
            </Link>
        </div>
    );
};

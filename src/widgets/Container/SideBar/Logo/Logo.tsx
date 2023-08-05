import { Link } from 'react-router-dom';

import { Route } from 'shared/configs/routes';

import cls from './Logo.module.scss';

export const Logo = () => {
    return (
        <div className={cls.logo} onClick={() => {  }}>
            <Link to={Route.Main}>
                <img className='logo' src='/logo.svg' />
                Base Admin
            </Link>
        </div>
    );
};

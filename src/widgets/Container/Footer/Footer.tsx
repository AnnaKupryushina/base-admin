import { Link } from 'react-router-dom';

import { Route } from 'shared/configs/routes';

import './Footer.scss';

export const Footer = () => {
    return (
        <footer className='footer'>
            <div className='container'>
                <div className='footer__content'>
                    <Link to={Route.Main} className='footer__logo'>
                        <img className='logo' src='/logo.svg' />
                    </Link>
                </div>
            </div>
        </footer>
    );
};

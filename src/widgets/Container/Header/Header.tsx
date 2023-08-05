import { memo } from 'react';
import cn from 'classnames';

import { Logo } from './Logo/Logo';
import { ThemeSwitcher } from './ThemeSwither';

import './Header.scss';

export const Header = memo(() => {
    return (
        <header className='header'>
            <div className={cn('container', 'header__content')}>
                <Logo />
                <div className='header__menu'>
                    <ThemeSwitcher />
                </div>
            </div>
        </header>
    );
});

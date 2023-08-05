import { memo } from 'react';
import cn from 'classnames';

import './Header.scss';

export const Header = memo(() => {
    return (
        <header className='header'>
            <div className={cn('container', 'header__content')}>
                <div className='header__menu'>
                    
                </div>
            </div>
        </header>
    );
});

import { memo } from 'react';
import cn from 'classnames';

import { Navbar } from './Navbar/Navbar';

import './Header.scss';

export const Header = memo(() => {
	return (
		<header className='header'>
			<div className={cn('container', 'header__content')}>
				<div className='header__menu'>
                    
				</div>
				<Navbar className={''} />
			</div>
		</header>
	);
});

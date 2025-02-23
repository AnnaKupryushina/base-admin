import { memo } from 'react';
import cn from 'classnames';

import { Navbar } from './Navbar/Navbar';

import cls from './Header.module.scss';

export const Header = memo(() => {
  return (
    <header className={cls.header}>
      <div className={cn(cls.content)}>
        <Navbar className={cls.navbar} />
      </div>
    </header>
  );
});

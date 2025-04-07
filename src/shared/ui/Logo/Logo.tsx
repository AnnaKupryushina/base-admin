import { memo } from 'react';
import { Link } from 'react-router-dom';
import cn from 'classnames';

import { Route } from 'shared/configs/routes';

import cls from './Logo.module.scss';

interface LogoProps {
  collapsed?: boolean;
  className?: string;
}

export const Logo = memo(({ collapsed, className }: LogoProps) => {
  return (
    <div className={cn(cls.logo, className)} onClick={() => {}}>
      <Link to={Route.Main} className={cls.link}>
        <img className={cls.img} src="/logo.svg" />
        <span className={cn(cls.text, { [cls.collapsed]: collapsed })}>Base Admin</span>
      </Link>
    </div>
  );
});

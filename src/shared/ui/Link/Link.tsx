import { PropsWithChildren, memo } from 'react';
import { Link, LinkProps } from 'react-router-dom';
import cn from 'classnames';

import cls from './Link.module.scss';

export enum AppLinkTheme {
  Primary = 'primary',
  Secondary = 'secondary',
}

interface AppLinkProps extends LinkProps {
  className?: string;
  theme?: AppLinkTheme;
  isActive?: boolean;
}

export const AppLink = memo(
  ({
    className,
    theme = AppLinkTheme.Primary,
    isActive = false,
    children,
    ...otherProps
  }: PropsWithChildren<AppLinkProps>) => {
    return (
      <Link {...otherProps} className={cn(className, cls.applink, cls[theme], { [cls.active]: isActive })}>
        {children}
      </Link>
    );
  },
);

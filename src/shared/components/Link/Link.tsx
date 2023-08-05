import { PropsWithChildren } from 'react';
import { Link, LinkProps } from 'react-router-dom';
import cn from 'classnames';

import { Route } from 'shared/configs/routes';

import cls from './Link.module.scss';

export enum AppLinkTheme {
    Primary = 'primary',
    Secondary = 'secondary'
}

interface AppLinkProps extends LinkProps {
    className: string;
    theme: AppLinkTheme;
}

export const AppLink = ({ 
    className, 
    theme = AppLinkTheme.Primary, 
    children, 
    ...otherProps
}: PropsWithChildren<AppLinkProps>) => {
    return (
        <Link 
            {...otherProps} 
            className={cn(className, cls.applink, cls[theme])} 
            to={Route.Main} 
        >
            {children}
        </Link>
    );
}
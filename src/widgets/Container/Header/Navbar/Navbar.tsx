import { Link } from 'react-router-dom';
import cn from 'classnames';

import { Route } from 'shared/configs/routes';

import cls from './Navbar.module.scss';

interface NavBarProps {
    className: string;
}

export const Navbar = ({ className }: NavBarProps) => {
    return (
        <div className={cn(cls.navbar, className)}>
            <Link to={Route.Main}></Link>
        </div>
    );
}

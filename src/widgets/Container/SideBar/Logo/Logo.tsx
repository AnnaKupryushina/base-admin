import { Link } from 'react-router-dom';
import cn from 'classnames';

import { Route } from 'shared/configs/routes';

import cls from './Logo.module.scss';

interface LogoProps {
	collapsed?: boolean;
}

export const Logo = ({ collapsed }: LogoProps) => {
	return (
		<div className={cls.logo} onClick={() => {  }}>
			<Link to={Route.Main}>
				<img className={cls.img} src='/logo.svg' />
				<span  className={cn(cls.text, { [cls.collapsed]: collapsed })}>Base Admin</span>
			</Link>
		</div>
	);
};

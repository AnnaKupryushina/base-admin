import { useState } from 'react';
import cn from 'classnames';

import { Button, ButtonSize } from 'shared/ui/Button/Button';
import { AppLink } from 'shared/ui/Link/Link';
import { Route } from 'shared/configs/routes';
import Home from 'shared/assets/icons/home.svg';
import { Logo } from 'shared/ui/Logo/Logo';

import cls from './SideBare.module.scss';

const items = [
	{ icon: Home, title: 'Рабочий стол', route: Route.Main },
	{ icon: Home, title: 'Проекты', route: Route.Templates },
	{ icon: Home, title: 'Создать темплейт', route: `${Route.Templates}/0` },
	// { icon: Home, title: 'Финансовое планирование', route: '' },
	// { icon: Home, title: 'Документы', route: '' },
	// { icon: Home, title: 'Организационная структура', route: '' },
	// { icon: Home, title: 'Бизнес процессы', route: '' },
	// { icon: Home, title: 'Настройки', route: '' },
	{ icon: Home, title: 'Профиль', route: Route.Profile },
	{ icon: Home, title: 'Настройки', route: Route.Settings },
];

interface SidebarProps {
    className?: string;
}

export const SideBar = ({ className }: SidebarProps) => {
	const [collapsed, setCollapsed] = useState(false);

	const onToggle = () => setCollapsed(prev => !prev);

	return (
		<div className={cn(cls.sidebar, className, { [cls.collapsed]: collapsed })}>
			<Logo collapsed={collapsed} className={cls.logoContainer} />
			<div className={cls.menu}>
				{items.map(item => (
					<AppLink 
						key={item.title} 
						to={item.route}
						className={cls.item}
					>
						<item.icon className={cls.icon} />
						<span className={cls.link}>{item.title}</span>
					</AppLink>
				))}
			</div>
			<Button 
				onClick={onToggle}
				className={cls.collapsedBtn}
				size={ButtonSize.M}
			>
				{collapsed ? '>' : '<'}
			</Button>
		</div>
	);
};

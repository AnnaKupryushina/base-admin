import { useState } from 'react';
import cn from 'classnames';

import { Button, ButtonSize } from 'shared/components/Button/Button';
import { AppLink } from 'shared/components/Link/Link';
import { Route } from 'shared/configs/routes';
import Home from 'shared/assets/icons/home.svg';

import cls from './SideBare.module.scss';
import { Logo } from './Logo/Logo';
import { ThemeSwitcher } from './ThemeSwither';

const items = [
	{ icon: Home, title: 'Рабочий стол', route: Route.Main },
	{ icon: Home, title: 'Проекты', route: Route.Main },
	{ icon: Home, title: 'Финансовое планирование', route: Route.Main },
	{ icon: Home, title: 'Документы', route: Route.Main },
	{ icon: Home, title: 'Организационная структура', route: Route.Main },
	{ icon: Home, title: 'Бизнес процессы', route: Route.Main },
	{ icon: Home, title: 'Настройки', route: Route.Main },
];

interface SidebarProps {
    className?: string;
}

export const SideBar = ({ className }: SidebarProps) => {
	const [collapsed, setCollapsed] = useState(false);

	const onToggle = () => setCollapsed(prev => !prev);

	return (
		<div className={cn(cls.sidebar, className, { [cls.collapsed]: collapsed })}>
			<Logo collapsed={collapsed} />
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
			<ThemeSwitcher />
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

import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import cn from 'classnames';

import { Button, ButtonSize } from 'shared/ui/Button';
import { AppLink } from 'shared/ui/Link/Link';
import { Route } from 'shared/configs/routes';
import Home from 'shared/assets/icons/home.svg';
import EventList from 'shared/assets/icons/eventList.svg';
//import TemplateAdd from 'shared/assets/icons/templateAdd.svg'; //remove if ununsed
import Profile from 'shared/assets/icons/profile.svg';
import Settings from 'shared/assets/icons/settings.svg';
import BusinessProcess from 'shared/assets/icons/businessProcesses.svg';
import Permissions from 'shared/assets/icons/permission.svg';
import { Logo } from 'shared/ui/Logo/Logo';

import cls from './SideBare.module.scss';

const items = [
	{ icon: Home, title: 'Рабочий стол', route: `/${Route.Main}` },
	{ icon: EventList, title: 'Шаблоны', route: `/${Route.Templates}` },
	// { icon: TemplateAdd, title: 'Создать шаблон', route: `${Route.Templates}/0` },
	// { icon: Home, title: 'Финансовое планирование', route: '' },
	// { icon: Home, title: 'Документы', route: '' },
	// { icon: Home, title: 'Организационная структура', route: '' },
	// { icon: Home, title: 'Бизнес процессы', route: '' },
	{ icon: Profile, title: 'Профиль', route: `/${Route.Profile}` },
	{ icon: Settings, title: 'Настройки', route: `/${Route.Settings}` },
	{ icon: BusinessProcess, title: 'Бизнес процессы', route: `/${Route.BusinessProcesses}` },
	{ icon: Permissions, title: 'Права и доступы', route: `/${Route.PermissionsPage}` },
];

interface SidebarProps {
	className?: string;
}

export const SideBar = ({ className }: SidebarProps) => {
	const { pathname } = useLocation();

	const [collapsed, setCollapsed] = useState(false);
	const [activeLink, setActiveLink] = useState(0);

	const onToggle = () => setCollapsed(prev => !prev);

	useEffect(() => {
		setActiveLink(items.map(element => element.route).indexOf(pathname));
	}, [pathname]);

	return (
		<div className={cn(cls.sidebar, className, { [cls.collapsed]: collapsed })}>
			<Logo collapsed={collapsed} className={cls.logoContainer} />
			<div className={cls.menu}>
				{items.map((item, index) => (
					<AppLink
						key={item.title}
						to={item.route}
						className={cls.item}
						isActive={activeLink === index}
					>
						<item.icon className={cls.icon} width={24} height={24} />
						<span className={cls.link}>{item.title}</span>
					</AppLink>
				))}
			</div>
			<Button
				onClick={onToggle}
				className={cls.collapsedBtn}
				size={ButtonSize.S}
			>
				{collapsed ? '>' : '<'}
			</Button>
		</div>
	);
};

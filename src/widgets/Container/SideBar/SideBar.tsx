import { useState } from 'react';
import cn from 'classnames';

import cls from './SideBare.module.scss';
import { Logo } from './Logo/Logo';
import { ThemeSwitcher } from './ThemeSwither';

const items = [
    { icon: <></>, title: 'Рабочий стол' },
    { icon: <></>, title: 'Проекты' },
    { icon: <></>, title: 'Финансовое планирование' },
    { icon: <></>, title: 'Документы' },
    { icon: <></>, title: 'Организационная структура' },
    { icon: <></>, title: 'Бизнес процессы' },
    { icon: <></>, title: 'Настройки' },
];

interface SidebarProps {
    className?: string;
}

export const SideBar = ({ className }: SidebarProps) => {
    const [collapsed, setCollapsed] = useState(false);

    const onToggle = () => setCollapsed(prev => !prev);

    return (
        <div className={cn(cls.sidebar, className, { [cls.collapsed]: collapsed })}>
            <Logo />
            
            {items.map(item => (
                <div key={item.title}>
                    {item.icon}
                    {item.title}
                </div>
            ))}
            <ThemeSwitcher />
            <button onClick={onToggle}>Toggle</button>
        </div>
    );
}

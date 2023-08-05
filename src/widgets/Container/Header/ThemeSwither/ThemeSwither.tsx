import cn from 'classnames';

import { useTheme, Theme } from 'App/providers/ThemeProvider/ui/ThemeProvider';

import cls from './ThemeSwitcher.module.scss';

interface ThemeSwitcherProps {
    className?: string;
}

export const ThemeSwitcher = ({ className }: ThemeSwitcherProps) => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button 
            onClick={toggleTheme}
            className={cn(cls.themeSwitcher, className)}
        >
            {theme === Theme.Dark ? 'Dark theme' : 'Light theme'}
        </button>
    );
}

import cn from 'classnames';

import { useTheme, Theme } from 'App/providers/ThemeProvider/ui/ThemeProvider';
import { Button, ButtonSize, ButtonTheme } from 'shared/components/Button/Button';

import cls from './ThemeSwitcher.module.scss';

interface ThemeSwitcherProps {
    className?: string;
}

export const ThemeSwitcher = ({ className }: ThemeSwitcherProps) => {
	const { theme, toggleTheme } = useTheme();

	return (
		<Button 
			onClick={toggleTheme}
			className={cn(cls['theme-switcher'], className)}
			theme={ButtonTheme.Outlined}
			size={ButtonSize.M}
			
		>
			{theme === Theme.Dark ? 'Dark theme' : 'Light theme'}
		</Button >
	);
};

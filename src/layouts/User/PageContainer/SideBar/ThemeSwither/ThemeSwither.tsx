import cn from 'classnames';

import { useTheme, Theme } from 'app/providers/ThemeProvider/ui/ThemeProvider';
import { Button, ButtonVariant } from 'shared/ui/Button';

import cls from './ThemeSwitcher.module.scss';

interface ThemeSwitcherProps {
	className?: string;
}

export const ThemeSwitcher = ({ className }: ThemeSwitcherProps) => {
	const { theme, toggleTheme } = useTheme();

	return (
		<Button
			onClick={toggleTheme}
			className={cn(cls.themeSwitcher, className)}
			variant={ButtonVariant.Clear}
		>
			{theme === Theme.Dark ? 'Dark theme' : 'Light theme'}
		</Button>
	);
};

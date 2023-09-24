import cn from 'classnames';

import { ThemeSwitcher } from 'widgets/Container/SideBar/ThemeSwither';

import cls from './Settings.module.scss';
import { ContentHeader } from 'shared/ui/Content/ContentHeader/ContentHeader';


interface SettingsPageProps {
	className: string;	
}

export const SettingsPage = ({ className }: SettingsPageProps) => {
	return (
		<div className={cn(cls.Settings, className)}>
			<ContentHeader 
				title='Настройки'
				buttonText='Редактировать'
			/>
			<ThemeSwitcher />
		</div>
	);
};

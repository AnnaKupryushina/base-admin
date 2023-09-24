import cn from 'classnames';

import { ThemeSwitcher } from 'widgets/Container/SideBar/ThemeSwither';

import cls from './Settings.module.scss';
import { ContainerHeader } from 'shared/ui/ContainerHeader/ContainerHeader';


interface SettingsPageProps {
	className: string;	
}

export const SettingsPage = ({ className }: SettingsPageProps) => {
	return (
		<div className={cn(cls.Settings, className)}>
			<ContainerHeader 
				title='Настройки'
				buttonText='Редактировать'
			/>
			<ThemeSwitcher />
		</div>
	);
};

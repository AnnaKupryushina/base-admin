import cn from 'classnames';

import { ThemeSwitcher } from 'widgets/Container/SideBar/ThemeSwither';
import { ContentHeader, Content } from 'shared/ui/Content';

import cls from './Settings.module.scss';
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
			<Content>
				<ThemeSwitcher />
			</Content>
		</div>
	);
};

import cn from 'classnames';

import { ContentHeader, Content } from 'shared/ui/Content';
import { ThemeSwitcher } from 'widgets/Container/SideBar/ThemeSwither';

import cls from './Settings.module.scss';
interface SettingsPageProps {
	className: string;	
}

export const SettingsPage = ({ className }: SettingsPageProps) => {
	return (
		<div className={cn(cls.settings, className)}>
			<ContentHeader 
				title='Настройки'
				buttonText='Редактировать'
			/>
			<Content>
				<div className={cls.item}>
					<div>Переключить тему:</div>
					<ThemeSwitcher />
				</div>
			</Content>
		</div>
	);
};

import { ContentHeader, Content, Container } from 'shared/ui/Content';
import { ThemeSwitcher } from 'widgets/Container/SideBar/ThemeSwither';

import cls from './Settings.module.scss';

interface SettingsPageProps {
	className: string;
}

export const SettingsPage = ({ className }: SettingsPageProps) => {
	return (
		<Container>
			<ContentHeader
				title='Настройки'
				buttonText='Редактировать'
				onClick={() => {  }}
			/>
			<Content>
				<div className={cls.item}>
					<div>Переключить тему:</div>
					<ThemeSwitcher />
				</div>
			</Content>
		</Container>
	);
};

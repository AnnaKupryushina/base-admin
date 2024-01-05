import { MainContainer, ThemeSwitcher } from 'layouts/User';

import cls from './Settings.module.scss';

const HEADER = {
	title: 'Настройки',
	primaryButton: {
		text: 'Редактировать',
	},
};

interface SettingsPageProps {
	className: string;
}

export const SettingsPage = ({ className }: SettingsPageProps) => {
	return (
		<MainContainer header={HEADER}>
			<div className={cls.item}>
				<div>Переключить тему:</div>
				<ThemeSwitcher />
			</div>
		</MainContainer>
	);
};

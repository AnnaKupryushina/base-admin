//import { Profile } from 'entities/Profile';
import { MainContainer } from 'layouts/User';

//import cls from './Profile.module.scss';

const HEADER = {
	title: 'Профиль',
	primaryButton: {
		text: 'Редактировать',
	},
};

interface ProfilePageProps {
	className: string;
}

export const ProfilePage = ({ className }: ProfilePageProps) => {
	return (
		<MainContainer header={HEADER}>
		</MainContainer>
	);
};

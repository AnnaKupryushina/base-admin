import { MainContainer } from 'layouts/User';

//import cls from './Main.module.scss';

const HEADER = {
	title: 'Задачи',
	primaryButton: {
		text: 'Добавить задачу',
	},
};

interface MainPageProps {
	className: string;
}

export const MainPage = ({ className }: MainPageProps) => {
	return (
		<MainContainer header={HEADER}>
		</MainContainer>
	);
};

123

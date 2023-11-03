import { ContentHeader, Content, Container } from 'shared/ui/Content';

//import cls from './Main.module.scss';

const PRIMARY_BUTTON = {
	text: 'Добавить задачу',
};

interface MainPageProps {
	className: string;
}

export const MainPage = ({ className }: MainPageProps) => {
	return (
		<Container>
			<ContentHeader
				title='Задачи'
				primaryButton={PRIMARY_BUTTON}
			/>
			<Content>

			</Content>
		</Container>
	);
};

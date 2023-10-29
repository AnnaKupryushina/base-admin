import { ContentHeader, Content, Container } from 'shared/ui/Content';

//import cls from './Main.module.scss';

interface MainPageProps {
	className: string;
}

export const MainPage = ({ className }: MainPageProps) => {
	return (
		<Container>
			<ContentHeader
				title='Задачи'
				primaryButton={{
					text: 'Добавить задачу',
				}}
			/>
			<Content>

			</Content>
		</Container>
	);
};

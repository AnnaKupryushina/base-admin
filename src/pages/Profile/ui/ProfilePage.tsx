//import { Profile } from 'entities/Profile';
import { Content, ContentHeader, Container } from 'shared/ui/Content';

//import cls from './Profile.module.scss';

interface ProfilePageProps {
	className: string;
}

export const TemplatePage = ({ className }: ProfilePageProps) => {
	return (
		<Container>
			<ContentHeader
				title='Профиль'
				buttonText='Редактировать'
				onClick={() => {  }}
			/>
			<Content>

			</Content>
		</Container>
	);
};

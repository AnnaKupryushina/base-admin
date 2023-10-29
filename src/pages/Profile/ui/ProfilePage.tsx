//import { Profile } from 'entities/Profile';
import { Content, ContentHeader, Container } from 'shared/ui/Content';

//import cls from './Profile.module.scss';

const PRIMARY_BUTTON = {
	text: 'Редактировать',
};

interface ProfilePageProps {
	className: string;
}

export const TemplatePage = ({ className }: ProfilePageProps) => {
	return (
		<Container>
			<ContentHeader
				title='Профиль'
				primaryButton={PRIMARY_BUTTON}
			/>
			<Content>

			</Content>
		</Container>
	);
};

import { Route } from 'shared/configs/routes';
import { ContentHeader, Content, Container } from 'shared/ui/Content';

//import cls from './Templates.module.scss';

const templates = [
	{ id: '1', title: '1', createdAt: '', type: '' },
	{ id: '2', title: '2', createdAt: '', type: '' },
	{ id: '3', title: '3', createdAt: '', type: '' },
];

const PRIMARY_BUTTON = {
	text: 'Добавить шаблон',
	route: '0',
};

const SECONDARY_BUTTON = {
	text: 'Компоненты',
	route: `/${Route.Templates}/${Route.TemplateComponents}`,
};

interface TemplatesPageProps {
	className: string;
}

export const TemplatesPage = ({ className }: TemplatesPageProps) => {
	return (
		<Container>
			<ContentHeader
				title='Шаблоны'
				primaryButton={PRIMARY_BUTTON}
				secondaryButton={SECONDARY_BUTTON}
			/>
			<Content>
				<div>
					{templates.map(element => (
						<div key={element.id}>
							{element.title}
						</div>
					))}
				</div>
			</Content>
		</Container>
	);
};

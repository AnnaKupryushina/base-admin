import { useNavigate } from 'react-router-dom';

import { Route } from 'shared/configs/routes';
import { ContentHeader, Content, Container } from 'shared/ui/Content';

//import cls from './Templates.module.scss';

const templates = [
	{ id: '1', title: '1', createdAt: '', type: '' },
	{ id: '2', title: '2', createdAt: '', type: '' },
	{ id: '3', title: '3', createdAt: '', type: '' },
];

interface TemplatesPageProps {
	className: string;
}

export const TemplatesPage = ({ className }: TemplatesPageProps) => {
	const navigate = useNavigate();

	return (
		<Container>
			<ContentHeader
				title='Шаблоны'
				buttonText='Добавить шаблон'
				onClick={() => navigate(`/${Route.Templates}/0`)}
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

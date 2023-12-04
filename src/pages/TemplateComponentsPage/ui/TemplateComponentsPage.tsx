import { ContentHeader, Content, Container } from 'shared/ui/Content';

//import cls from './Templates.module.scss';

const templates = [
	{ id: '1', title: '1', createdAt: '', type: '' },
	{ id: '2', title: '2', createdAt: '', type: '' },
	{ id: '3', title: '3', createdAt: '', type: '' },
];

interface TemplateComponentsPageProps {
	className: string;
}

export const TemplateComponentsPage = ({ className }: TemplateComponentsPageProps) => {
	return (
		<Container>
			<ContentHeader
				title='Компоненты'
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

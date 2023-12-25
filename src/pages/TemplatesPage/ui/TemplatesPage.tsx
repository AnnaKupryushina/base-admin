import { useEffect, MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { ContentHeader, Content, Container } from 'shared/ui/Content';
import { Route } from 'shared/configs/routes';
import { DeleteButtonIcon } from 'shared/ui/Button/IconButton/DeleteIconButton';
import { fetchTemplates, deleteTemplate } from 'entities/Template';
import { getTemplates } from 'entities/Template/model/slice/templatesSlice';

import cls from './Templates.module.scss';

const templates = [
	{ id: '1', title: '1', createdAt: '', type: '' },
	{ id: '2', title: '2', createdAt: '', type: '' },
	{ id: '3', title: '3', createdAt: '', type: '' },
];

const PRIMARY_BUTTON = {
	text: 'Добавить шаблон',
	route: '0',
};

interface TemplatesPageProps {
	className: string;
}

export const TemplatesPage = ({ className }: TemplatesPageProps) => {
	const dispatch = useAppDispatch();

	//const templates = useSelector(getTemplates.selectAll);

	useEffect(() => {
		dispatch(fetchTemplates());
	}, [dispatch]);

	return (
		<Container>
			<ContentHeader
				title='Шаблоны'
				primaryButton={PRIMARY_BUTTON}
			/>
			<Content>
				<div className={cls.items}>
					{templates.map(element => (
						<Link
							key={element.id}
							className={cls.item}
							to={`/${Route.Templates}/${element.id}`}
						>
							{element.title}
							<DeleteButtonIcon
								onClick={(event: MouseEvent) => {
									event.preventDefault();
									dispatch(deleteTemplate(element.id));
								}}
							/>
						</Link>
					))}
				</div>
			</Content>
		</Container>
	);
};

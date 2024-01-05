import { useEffect, MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Route } from 'shared/configs/routes';
import { DeleteButtonIcon } from 'shared/ui/Button/IconButton/DeleteIconButton';
import { fetchTemplates, deleteTemplate } from 'entities/Template';
import { getTemplates } from 'entities/Template/model/slice/templatesSlice';
import { MainContainer } from 'layouts/User';

import cls from './Templates.module.scss';

// const templates = [
// 	{ id: '1', title: '1', createdAt: '', type: '' },
// 	{ id: '2', title: '2', createdAt: '', type: '' },
// 	{ id: '3', title: '3', createdAt: '', type: '' },
// ];

const HEADER = {
	title: 'Шаблоны',
	primaryButton: {
		text: 'Добавить шаблон',
		route: '0',
	},
};

export const TemplatesPage = () => {
	const dispatch = useAppDispatch();

	const templates = useSelector(getTemplates.selectAll);

	useEffect(() => {
		dispatch(fetchTemplates());
	}, [dispatch]);

	return (
		<MainContainer header={HEADER}>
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
		</MainContainer>
	);
};

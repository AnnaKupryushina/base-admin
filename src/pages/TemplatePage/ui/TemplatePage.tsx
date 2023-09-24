import cn from 'classnames';

import { Template } from 'entities/Template';
import { ContentHeader } from 'shared/ui/Content/ContentHeader/ContentHeader';

import cls from './Template.module.scss';

const template = {
	id: '1',
	title: '',
	order: ['1', '2', '3'],
	values: {
		1: { type: '' },
		2: { type: '' },
		3: { type: '' },
	}
};

interface TemplatePageProps {
	className: string;
}

export const TemplatePage = ({ className }: TemplatePageProps) => {
	return (
		<div className={cn(cls.Template, className)}>
			<ContentHeader 
				title='Шаблон'
				buttonText='Сохранить шаблон'
			/>
			<Template />
		</div>
	);
};

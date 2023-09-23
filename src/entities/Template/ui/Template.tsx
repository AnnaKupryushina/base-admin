import cn from 'classnames';

import cls from './Template.module.scss';

interface TemplateProps {
	className?: string;
}

export const Template = ({ className }: TemplateProps) => {
	return (
		<div className={cn(cls.Template, className)}>template</div>
	);
};

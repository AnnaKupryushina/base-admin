import cn from 'classnames';

import cls from './NotFound.module.scss';

interface NotFoundPageProps {
	className: string;
}


export const NotFound = ({ className }: NotFoundPageProps) => {
	return (
		<div className={cn(cls.notFound, className)}>Страница не найдена</div>
	);
};

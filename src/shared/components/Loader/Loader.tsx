import cn from 'classnames';

import cls from './Loader.module.scss';

interface LoaderProps {
    className?: string;
}

export const Loader = ({ className }: LoaderProps) => (
	<div className={cn(cls.loader, className)}>
		<div className={cls.content} />
	</div>
);

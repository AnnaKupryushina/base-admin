import { ReactNode } from 'react';
import cn from 'classnames';

import cls from './Container.module.scss';

interface ContainerProps {
	className?: string;
	children: ReactNode;
}

export const Container = ({ className, children }: ContainerProps) => {
	return (
		<div className={cn(cls.container, className)}>
			{children}
		</div>
	);
};

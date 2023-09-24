import { ReactNode } from 'react';
import cn from 'classnames';

import cls from './OutletWrapper.module.scss';

interface OutletWrapperProps {
	className?: string;
	children: ReactNode;
}

export const OutletWrapper = ({ className, children }: OutletWrapperProps) => {
	return (
		<div className={cn(cls.OutletWrapper, className)}>
			{children}
		</div>
	);
};

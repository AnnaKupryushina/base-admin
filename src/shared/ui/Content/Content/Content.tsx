import cn from 'classnames';

import cls from './Content.module.scss';
import { ReactNode } from 'react';

export enum ContentTheme {
    Default = 'default',
}

interface ContentProps {
    theme?: ContentTheme;
	className?: string;
	children: ReactNode;
}

export const Content = ({ 
	className, 
	theme = ContentTheme.Default,
	children,
}: ContentProps) => {
	return (
		<div className={cn(cls.Content, className, cls[theme])}>
			{children}
		</div>
	);
};

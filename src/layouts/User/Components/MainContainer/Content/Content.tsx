import { ReactNode } from 'react';
import cn from 'classnames';

import cls from './Content.module.scss';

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
		<div className={cn(cls.content, className, cls[theme])}>
			{children}
		</div>
	);
};

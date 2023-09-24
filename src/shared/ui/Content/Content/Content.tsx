import cn from 'classnames';

import cls from './Content.module.scss';

export enum ContentTheme {
    Default = 'default',
}

interface ContentProps {
    theme?: ContentTheme;
	className?: string;
}

export const Content = ({ 
	className, 
	theme = ContentTheme.Default,
}: ContentProps) => {
	return (
		<div className={cn(cls.Content, className, cls[theme])}>
		</div>
	);
};

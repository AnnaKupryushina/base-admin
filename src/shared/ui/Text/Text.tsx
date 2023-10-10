import cn from 'classnames';

import cls from './Text.module.scss';

export enum TextTheme {
    Default = 'default',
    Error = 'error',
}

interface TextProps {
    className?: string;
    title?: string;
    text?: string;
    theme?: TextTheme;
}

export const Text = ({ 
	className, 
	title,
	text,
	theme = TextTheme.Default,
}: TextProps) => {
	return (
		<div className={cn(cls.Text, className, cls[theme])}>
			{title && <div className={cls.title}>{title}</div>}
			{text && <div className={cls.text}>{text}</div>}
		</div>
	);
};

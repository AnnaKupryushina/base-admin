import cn from 'classnames';

import { Button, ButtonVariant } from '../../Button/Button';

import cls from './ContentHeader.module.scss';

export enum ContentHeaderTheme {
    Default = 'default',
}

interface ContentHeaderProps {
    title: string;
	hasButton?: boolean;
    buttonText?: string;
    theme?: ContentHeaderTheme;
	className?: string;
	onClick: () => void;
}

export const ContentHeader = ({
	className,
	title,
	hasButton = true,
	buttonText,
	onClick,
	theme = ContentHeaderTheme.Default,
}: ContentHeaderProps) => {
	return (
		<div className={cn(cls.contentHeader, className, cls[theme])}>
			{title &&
				<div className={cls.title}>{title}</div>
			}
			{hasButton &&
				<Button
					className={cls.loginBtn}
					variant={ButtonVariant.Contained}
					onClick={onClick}
				>
					{buttonText}
				</Button>
			}
		</div>
	);
};

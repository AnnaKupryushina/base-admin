import cn from 'classnames';

import { Button, ButtonTheme } from '../Button/Button';

import cls from './ContainerHeader.module.scss';

export enum ContainerHeaderTheme {
    Default = 'default',
}

interface ContainerHeaderProps {
    title: string;
	hasButton?: boolean;
    buttonText?: string;
    theme?: ContainerHeaderTheme;
	className?: string;
}

export const ContainerHeader = ({ 
	className, 
	title,
	hasButton = true,
	buttonText,
	theme = ContainerHeaderTheme.Default,
}: ContainerHeaderProps) => {
	return (
		<div className={cn(cls.ContainerHeader, className, cls[theme])}>
			{title && 
				<div className={cls.title}>{title}</div>
			}
			{hasButton &&
				<Button  
					className={cls.loginBtn} 
					theme={ButtonTheme.Contained}
					onClick={() => { }}
				>
					{buttonText}
				</Button>
			}
		</div>
	);
};

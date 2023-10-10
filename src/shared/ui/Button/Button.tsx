import { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import cn from 'classnames';

import cls from './Button.module.scss';

export enum ButtonTheme {
    Clear = 'clear',
	ClearInverted = 'clearInverted',
	Outlined = 'outlined',
	Contained = 'contained',
	ContainedInverted = 'containedInverted',
}

export enum ButtonSize {
	L = 'size_l',
	M = 'size_m',
	S = 'size_s'
}

export enum ButtonShape {
	Square = 'square',
	Circle = 'circle',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    className?: string;
    theme?: ButtonTheme;
	size?: ButtonSize;
	disabled?: boolean;
	shape?: ButtonShape;

}

export const Button = ({ 
	className, 
	theme = ButtonTheme.Clear, 
	size = ButtonSize.M,
	disabled,
	shape = ButtonShape.Square,

	children, 
	...otherProps
}: PropsWithChildren<ButtonProps>) => {
	return (
		<button
			{...otherProps}
			className={cn(cls.button, className, cls[theme], cls[size], cls[shape], { [cls.disabled]: disabled, })}
			disabled={disabled}
		>
			{children}
		</button>
	);
};

import cn from "classnames";
import { ButtonHTMLAttributes, PropsWithChildren } from "react";

import cls from './Button.module.scss';

enum ThemeButton {
    Clear = 'clear',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    className: string;
    theme: ThemeButton;
}

export const Button = ({ 
    className, 
    theme, 
    children, 
    ...otherProps
}: PropsWithChildren<ButtonProps>) => {
    return (
        <button
            {...otherProps}
            className={cn(cls.button, className, theme)}
        >
            {children}
        </button>
    );
}

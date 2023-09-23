import cn from 'classnames';

import cls from './Input.module.scss';

interface InputProps {
	className: string;
}


export const Input = ({ className }: InputProps) => {
	return (
		<div className={cn(cls.Input, className)}>Input</div>
	);
};

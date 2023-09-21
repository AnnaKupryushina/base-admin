import { memo, InputHTMLAttributes, ChangeEvent } from 'react';
import cn from 'classnames';

import cls from './Input.module.scss';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
    className?: string;
    value?: string;
    onChange?: (value: string) => void;
    type?: string;
}

export const Input = memo(({ 
	className, 
	value, 
	onChange,
	type = 'text',
	...otherProps
}: InputProps) => {
	const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
		onChange?.(event.target.value);
	};

	return (
		<div className={cn(cls.Input, className)}>
			<input
				{ ...otherProps }
				type={type} 
				value={value} 
				onChange={onChangeHandler} 
			/>
		</div>
	);
});

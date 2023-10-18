import { InputHTMLAttributes, ChangeEvent, RefObject, forwardRef } from 'react';
import cn from 'classnames';

import cls from './Input.module.scss';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
    className?: string;
    value?: string;
    onChange?: (value: string) => void;
    type?: string;
	label?: string;
	error?: string;
}

export const Input = forwardRef(({
	className,
	value,
	onChange,
	type = 'text',
	label,
	error,
	name,
	hidden,
	...otherProps
}: InputProps, ref: RefObject<HTMLInputElement>) => {
	const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
		onChange?.(event.target.value);
	};

	return (
		<div className={className}>
			{label && !hidden &&
				<label htmlFor={`${name}-input`} className={cls.label}>{label}</label>
			}
			<input
				{ ...otherProps }
				ref={ref}
				className={cn(cls.input)}
				id={`${name}-input`}
				name={name}
				type={type}
				value={value ?? ''}
				onChange={onChangeHandler}
				hidden={hidden}
			/>
			{error && <div>{error}</div>}
		</div>
	);
});

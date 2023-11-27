import { InputHTMLAttributes, RefObject, forwardRef } from 'react';
import cn from 'classnames';
import { FieldError, Merge, FieldErrorsImpl } from 'react-hook-form';

import cls from './Input.module.scss';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    className?: string;
    type?: string;
	label?: string;
	error?: string | FieldError | Merge<FieldError, FieldErrorsImpl<any>>;
}

export const Input = forwardRef(({
	className,
	type = 'text',
	label,
	error,
	name,
	hidden,
	...otherProps
}: InputProps, ref: RefObject<HTMLInputElement>) => {

	//console.log(error);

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
				hidden={hidden}
			/>
			{typeof error === 'string' &&
				<div role='alert' className={cls.error}>{error}</div>
			}
		</div>
	);
});

import { ChangeEvent, InputHTMLAttributes, RefObject, forwardRef } from 'react';
import cn from 'classnames';

import cls from './CheckBox.module.scss';

export interface CheckBoxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
    className?: string;
    onChange?: (value: string) => void;
	label?: string;
	error?: string;
}

export const CheckBox = forwardRef(({
	className,
	onChange,
	label,
	//error,
	name,
	hidden,
	checked,
	...otherProps
}: CheckBoxProps, ref: RefObject<HTMLInputElement>) => {
	const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
		onChange?.(event.target.checked.toString());
	};

	return (
		<div className={cn(className, { [cls.hidden]: hidden })}>
			<input
				type="checkbox"
				id={name}
				name={name}
				checked={checked}
				onChange={onChangeHandler}
				ref={ref}
				{ ...otherProps }
			/>
			<label htmlFor={name} className={cls.label}>{label}</label>
		</div>
	);
});

import { SelectHTMLAttributes, RefObject, forwardRef } from 'react';
import cn from 'classnames';

import { SelectItem } from './type';

import cls from './Select.module.scss';

export enum SelectTheme {
    Clear = 'clear',
	ClearInverted = 'clearInverted',
	Outlined = 'outlined',
	Contained = 'contained',
	ContainedInverted = 'containedInverted',
}

export enum SelectSize {
	L = 'size_l',
	M = 'size_m',
	S = 'size_s'
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
    className?: string;
    options: (string | SelectItem)[];
    theme?: SelectTheme;
	size?: SelectSize;
	disabled?: boolean;
    label: string;
	name?: string;
	error?: string;
}

export const Select = forwardRef(({
	className,
	options = [],
	theme,
	size,
	disabled,
	label,
	name,
	error,
	hidden,
	...otherProps
}: SelectProps, ref: RefObject<HTMLSelectElement>) => {
	return (
		<div className={className}>
			{label && !hidden &&
				<label htmlFor={name} className={cls.label}>{label}</label>
			}
			<select
				ref={ref}
				name={name}
				id={name}
				className={cn(cls.select, cls[theme], cls[size], { [cls.disabled]: disabled })}
				disabled={disabled}
				hidden={hidden}
				{ ...otherProps }
			>
				{options.map(option => {
					if (typeof option === 'string') {
						return <option key={option} value={option}>{option}</option>;
					} else {
						return <option key={option.value} value={option.value}>{option.label}</option>;
					}
				})}
			</select>
			{error && <div>{error}</div>}
		</div>
	);
});

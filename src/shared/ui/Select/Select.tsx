import { SelectHTMLAttributes, ChangeEvent, RefObject, forwardRef } from 'react';
import cn from 'classnames';

import { SelectItem } from 'entities/Template/ui/FieldsGroup/ChooseElementModal/ChooseElementTypeModal';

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

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange' | 'size'> {
    className?: string;
    value?: string;
    onChange?: (value: string) => void;
    options: SelectItem[];
    theme?: SelectTheme;
	size?: SelectSize;
	disabled?: boolean;
    label: string;
	name?: string;
	error?: string;
}

export const Select = forwardRef(({
	className,
	value,
	onChange,
	options = [],
	theme,
	size,
	disabled,
	label,
	name,
	error,
	hidden,
	defaultValue,
	...otherProps
}: SelectProps, ref: RefObject<HTMLSelectElement>) => {
	const onChangeHandler = (event: ChangeEvent<HTMLSelectElement>) => {
		onChange?.(event.target.value);
	};

	console.log(otherProps);

	return (
		<div className={className}>
			{label && !hidden &&
				<label htmlFor={name} className={cls.label}>{label}</label>
			}
			<select
				ref={ref}
				name={name}
				id={name}
				onChange={onChangeHandler}
				className={cn(cls.select, cls[theme], cls[size], { [cls.disabled]: disabled })}
				value={value ?? defaultValue}
				disabled={disabled}
				hidden={hidden}
				{ ...otherProps }
			>
				{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
			</select>
			{error && <div>{error}</div>}
		</div>
	);
});

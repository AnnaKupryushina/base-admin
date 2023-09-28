import { memo, SelectHTMLAttributes, ChangeEvent } from 'react';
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

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange' | 'size'> {
    className?: string;
    value?: string;
    onChange?: (value: string) => void;
    options: SelectItem[];
    theme?: SelectTheme;
	size?: SelectSize;
	disabled?: boolean;
    label: string;
	name?: string;
}

export const Select = memo(({ 
	className, 
	value, 
	onChange,
	options,
	theme,
	size,
	disabled,
	label,
	name,
	...otherProps
}: SelectProps) => {
	const onChangeHandler = (event: ChangeEvent<HTMLSelectElement>) => {
		onChange?.(event.target.value);
	};

	return (
		<>
			{label && <label htmlFor={name}>{label}</label>}
			<select 
				name={name} 
				id={name}
				onChange={onChangeHandler}
				className={cn(cls.select, className, cls[theme], cls[size], { [cls.disabled]: disabled })} 
				value={value}
				{ ...otherProps }
			>
				{options.map(option => <option key={option.value} value={option.value}>{option.value}</option>)}
			</select>
		</>
	);
});

import { SelectHTMLAttributes, ChangeEvent, forwardRef } from 'react';

import { SelectItem } from './type';

import { Select as UncontrolledSelect } from './UncontrolledSelect';

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange' | 'size'> {
    value?: string | number;
    onChange?: (value: string) => void;
    options: SelectItem[];
    label: string;
	error?: string;
}

export const Select = forwardRef(({
	value,
	onChange,
	defaultValue,
	...otherProps
}: SelectProps) => {
	const onChangeHandler = (event: ChangeEvent<HTMLSelectElement>) => {
		onChange?.(event.target.value);
	};

	return (
		<UncontrolledSelect
			{...otherProps}
			onChange={onChangeHandler}
			value={value ?? defaultValue}
		/>
	);
});

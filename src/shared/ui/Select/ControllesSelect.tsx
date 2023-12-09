import { SelectHTMLAttributes, ChangeEvent, forwardRef, RefObject, useEffect, useState, useRef } from 'react';

import { SelectItem } from './type';

import { Select as UncontrolledSelect } from './UncontrolledSelect';

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange' | 'size'> {
    value?: string | number;
    onChange?: (value: string | number) => void;
    options: SelectItem[];
    label: string;
	error?: string;
	removeEmpty?: boolean;
}

export const Select = forwardRef(({
	value,
	onChange,
	defaultValue,
	removeEmpty = false,
	...otherProps
}: SelectProps, ref: RefObject<HTMLSelectElement>) => {
	const [_options, setOptions] = useState<SelectItem[]>(otherProps.options);

	const firstSet = useRef(true);

	const onChangeHandler = (event: ChangeEvent<HTMLSelectElement>) => {
		onChange?.(event.target.value);
	};

	useEffect(() => {
		if (value && removeEmpty && firstSet.current) {
			setOptions(otherProps.options.filter(element => element.value !== ''));
			firstSet.current = false;
		}
	}, [otherProps.options, removeEmpty, value]);

	return (
		<UncontrolledSelect
			{...otherProps}
			onChange={onChangeHandler}
			value={value ?? defaultValue}
			options={_options}
			ref={ref}
		/>
	);
});

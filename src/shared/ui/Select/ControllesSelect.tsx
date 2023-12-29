import { SelectHTMLAttributes, ChangeEvent, forwardRef, RefObject, useEffect, useState, useRef } from 'react';

import { OptionValue, SelectItem } from './type';

import { Select as UncontrolledSelect } from './UncontrolledSelect';

export interface SelectProps<T extends OptionValue> extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange' | 'size'> {
	value?: T;
	onChange?: (value: T) => void;
	options: SelectItem<T>[];
	label: string;
	error?: string;
	removeEmpty?: boolean;
}

const ClickableSelect = <T extends OptionValue>({
	value,
	onChange,
	defaultValue,
	removeEmpty = false,
	...otherProps
}: SelectProps<T>, ref: RefObject<HTMLSelectElement>) => {
	const [_options, setOptions] = useState<SelectItem<T>[]>(otherProps.options);

	const firstSet = useRef(true);

	const onChangeHandler = (event: ChangeEvent<HTMLSelectElement>) => {
		onChange?.(event.target.value as T);
	};

	useEffect(() => {
		if (value && removeEmpty && firstSet.current) {
			setOptions(otherProps.options.filter(element => element.value !== null));
			firstSet.current = false;
		} else if (!removeEmpty) {
			setOptions(otherProps.options);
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
};

export const Select = forwardRef(ClickableSelect) as <T extends OptionValue>(
	props: SelectProps<T> & { ref?: React.ForwardedRef<HTMLSelectElement> }
) => ReturnType<typeof ClickableSelect>;

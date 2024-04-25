import { ChangeEvent, RefObject, forwardRef } from 'react';

import { Input as UncontrolledInput, InputProps as UncontrolledInputProps } from './UncontrolledInput';

export interface InputProps extends Omit<UncontrolledInputProps, 'value' | 'onChange'> {
	value?: string;
	onChange?: (value: string) => void;
}

export const Input = forwardRef(({
	value,
	onChange,
	...otherProps
}: InputProps, ref: RefObject<HTMLInputElement>) => {
	const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
		const value = event.target.value;

		if (otherProps.type === 'number') {
			onChange?.(typeof value === 'number' ? value : '');
		} else {
			onChange?.(value);
		}
	};

	return (
		<UncontrolledInput
			{...otherProps}
			value={value ?? ''}
			onChange={onChangeHandler}
			type={otherProps.type}
			ref={ref}
		/>
	);
});

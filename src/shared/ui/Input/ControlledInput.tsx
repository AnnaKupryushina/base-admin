import { ChangeEvent, RefObject, forwardRef } from 'react';

import { Input as UncontrolledInput, InputProps as UncontrolledInputProps } from './UncontrolledInput';

export interface InputProps extends Omit<UncontrolledInputProps, 'value' | 'onChange'> {
	value?: string | number;
	onChange?: (value: string | number) => void;
}

export const Input = forwardRef(({
	value,
	onChange,
	...otherProps
}: InputProps, ref: RefObject<HTMLInputElement>) => {
	const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
		const value = otherProps.type === 'number'
			? !isNaN(+event.target.value) ? +event.target.value : ''
			: event.target.value;

		onChange?.(value);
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

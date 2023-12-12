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
		onChange?.(event.target.value);
	};

	return (
		<UncontrolledInput
			{...otherProps}
			value={value ?? ''}
			onChange={onChangeHandler}
			ref={ref}
		/>
	);
});

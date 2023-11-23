import { InputHTMLAttributes, ChangeEvent } from 'react';

import { Input as UncontrolledInput } from './UncontrolledInput';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
    value?: string;
    onChange?: (value: string) => void;
}

export const Input = ({
	value,
	onChange,
	...otherProps
}: InputProps) => {
	const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
		onChange?.(event.target.value);
	};

	return (
		<UncontrolledInput
			{...otherProps}
			value={value ?? ''}
			onChange={onChangeHandler}
		/>
	);
};

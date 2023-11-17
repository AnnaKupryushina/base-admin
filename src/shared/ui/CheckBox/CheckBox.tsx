import { ChangeEvent, InputHTMLAttributes, forwardRef } from 'react';

import { UncontrolledCheckBox } from './UncontrolledCheckbox';

export interface CheckBoxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
    onChange?: (value: string) => void;
}

export const CheckBox = forwardRef(({
	onChange,
	//error,
	checked,
	...otherProps
}: CheckBoxProps) => {
	const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
		onChange?.(event.target.checked.toString());
	};

	return (
		<UncontrolledCheckBox
			{...otherProps}
			checked={checked}
			onChange={onChangeHandler}
		/>
	);
});

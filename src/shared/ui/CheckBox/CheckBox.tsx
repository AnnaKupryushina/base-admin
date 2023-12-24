import { ChangeEvent, RefObject, forwardRef } from 'react';

import { UncontrolledCheckBox, CheckBoxProps as UncontrolledCheckBoxProps } from './UncontrolledCheckbox';

export interface CheckBoxProps extends Omit<UncontrolledCheckBoxProps, 'value' | 'onChange'> {
	onChange?: (value: string) => void;
}

export const CheckBox = forwardRef(({
	onChange,
	//error,
	checked,
	...otherProps
}: CheckBoxProps, ref: RefObject<HTMLInputElement>) => {
	const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
		onChange?.(event.target.checked.toString());
	};

	return (
		<UncontrolledCheckBox
			{...otherProps}
			checked={checked}
			onChange={onChangeHandler}
			ref={ref}
		/>
	);
});

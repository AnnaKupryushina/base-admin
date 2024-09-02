import { Dispatch, SetStateAction, useRef, useState } from 'react';

import { useValidate } from 'shared/lib/hooks/useValidate';
import { TextArea, TextAreaProps } from 'shared/ui/TextArea/TextArea';

interface EditableTextFieldProps extends TextAreaProps {
	value: string;
	onChange: Dispatch<SetStateAction<string>>;
	placeholder?: string;
	hasValidation?: boolean;
	error?: string;
}

export const EditableTextField = ({
	value,
	onChange,
	placeholder,
	hasValidation = false,
	error,
	...rest
}: EditableTextFieldProps) => {
	const titleRef = useRef(null);

	const [isFocused, setIsFocused] = useState(false);

	const { error: onBlurError, validate } = useValidate(hasValidation);

	return (
		<TextArea
			{...rest}
			ref={titleRef}
			placeholder={placeholder}
			value={value}
			onChange={(value) => {
				if (value.length < 257) {
					onChange(value);
					validate?.(value);
				}
			}}
			onFocus={() => setIsFocused(true)}
			onBlur={() => {
				setIsFocused(false);
				validate?.(value);
			}}
			hideBorder={!!value && !isFocused}
			error={error ?? onBlurError ?? ''}
		/>
	);
};

import { Dispatch, SetStateAction, useRef, useState } from 'react';

import { useValidate } from 'shared/lib/hooks/useValidate';
import { TextArea } from 'shared/ui/TextArea/TextArea';

interface EditableTextFieldProps {
	value: string;
	setValue: Dispatch<SetStateAction<string>>;
	className: string;
}

export const EditableTextField = ({
	value,
	setValue,
	className,
	...rest
}: EditableTextFieldProps) => {
	const titleRef = useRef(null);

	const [isFocused, setIsFocused] = useState(false);

	const { error, validate } = useValidate();

	return (
		<TextArea
			{...rest}
			ref={titleRef}
			placeholder='Введите название шаблона'
			className={className}
			value={value}
			onChange={(value) => {
				if (value.length < 257) {
					setValue(value);
					validate(value);
				}
			}}
			onFocus={() => setIsFocused(true)}
			onBlur={() => {
				setIsFocused(false);
				validate(value);
			}}
			hideBorder={!!value && !isFocused}
			error={error}
		/>
	);
};

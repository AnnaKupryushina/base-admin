//import classNames from 'classnames';
import { Dispatch, SetStateAction, useRef, useState } from 'react';

import { REQUIRED_FIELD } from 'shared/const/validationErrors';
//import { EditButtonIcon } from 'shared/ui/Button';
import { TextArea } from 'shared/ui/TextArea/TextArea';

//import cls from './EditableTextField.module.scss';

interface EditableTextFieldProps {
	value: string;
	setValue: Dispatch<SetStateAction<string>>;
	className: string;
}

export const EditableTextField = ({ value, setValue, className, ...rest }: EditableTextFieldProps) => {
	const titleRef = useRef(null);

	const [isFocused, setIsFocused] = useState(false);
	const [error, setError] = useState('');

	return (
		// <div className={classNames(className, cls.container)}>
	// {/* <EditButtonIcon className={classNames(cls.editButton, { [cls.hide]: !isFocused })} /> */}
		<TextArea
			{...rest}
			ref={titleRef}
			placeholder='Введите название шаблона'
			className={className}
			value={value}
			onChange={(value) => {
				setValue(value);
				setError(value ? '' : REQUIRED_FIELD);
			}}
			onFocus={() => setIsFocused(true)}
			onBlur={() => {
				setIsFocused(false);
				setError(value ? '' : REQUIRED_FIELD);
			}}
			hideBorder={!!value && !isFocused}
			error={error}
		/>
		// </div>
	);
};

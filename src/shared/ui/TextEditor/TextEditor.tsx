import { RefObject, forwardRef } from 'react';
import cn from 'classnames';
import ReactQuill, { ReactQuillProps } from 'react-quill';
import 'react-quill/dist/quill.snow.css';

import cls from './TextEditor.module.scss';

export interface TextEditorProps extends Omit<ReactQuillProps, 'value' | 'onChange'> {
	className?: string;
	value?: string;
	onChange?: (value: string) => void;
	label?: string;
	error?: string;
	hidden?: boolean;
	name: string;
}

export const TextEditor = forwardRef(({
	className,
	value,
	onChange,
	label,
	error,
	name,
	hidden,
	...otherProps
}: TextEditorProps, ref: RefObject<ReactQuill>) => {
	const onChangeHandler = (value: string) => {
		onChange?.(value);
	};

	return (
		<>
			{label && !hidden &&
				<label htmlFor={`${name}-TextEditor`} className={cls.label}>{label}</label>
			}
			<ReactQuill
				{ ...otherProps }
				ref={ref}
				className={cn(cls.textEditor, className, { [cls.hidden]: hidden })}
				id={`${name}-TextEditor`}
				value={value ?? ''}
				onChange={onChangeHandler}
			/>
			{!hidden && error && <div>{error}</div>}
		</>
	);
});

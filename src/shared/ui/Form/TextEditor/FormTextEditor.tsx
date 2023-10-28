import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import ReactQuill from 'react-quill';
import cn from 'classnames';

import { TextEditor, TextEditorProps } from '../../TextEditor/TextEditor';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormTextEditorProps extends TextEditorProps {
	name: string;
	label?: string;
}

const FormTextEditorBase = ({
	name,
	label,
	...rest
}: FormTextEditorProps,
ref: RefObject<ReactQuill>): JSX.Element => {
	const { control, register, getValues } = useFormContext();

	return (
		<Controller
			name={name}
			control={control}
			render={({ field, fieldState: { error } }) => (
				<TextEditor
					{...rest}
					{...register(name)}
					{...field}
					ref={ref}
					label={label ?? getLabel(getValues, name)}
					error={error?.message}
					className={cn({ [cls.indents]: !rest.hidden })}
				/>
			)}
		/>
	);
};

export const FormTextEditor = forwardRef(FormTextEditorBase);

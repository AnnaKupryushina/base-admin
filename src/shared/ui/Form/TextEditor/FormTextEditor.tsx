import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import ReactQuill from 'react-quill';

import { TextEditor, TextEditorProps } from '../../TextEditor/TextEditor';
import { getSubstrBeforeDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { BlockPath } from '../types';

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
			render={({ field, fieldState: { error } }) => {
				return (
					<TextEditor
						{...rest}
						{...register(name)}
						{...field}
						ref={ref}
						label={label ?? getValues(`${getSubstrBeforeDot(name)}.${BlockPath.Label}`)}
						error={error?.message}
					/>
				);
			}}
		/>
	);
};

export const FormTextEditor = forwardRef(FormTextEditorBase);

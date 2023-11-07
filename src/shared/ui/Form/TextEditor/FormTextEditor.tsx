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
	isRegister?: boolean;
}

const FormTextEditorBase = ({
	name,
	label,
	isRegister = true,
	...rest
}: FormTextEditorProps,
ref: RefObject<ReactQuill>): JSX.Element => {
	const { control, getValues } = useFormContext();

	return (
		<>
			{isRegister
				? 	<Controller
					name={name}
					control={control}
					render={({ field, fieldState: { error } }) => (
						<TextEditor
							{...rest}
							{...field}
							//ref={ref}
							label={label ?? getLabel(getValues, name)}
							error={error?.message}
							className={cn({ [cls.indents]: !rest.hidden })}
						/>
					)}
				/>
				:  <TextEditor
					{...rest}
					name={name}
					ref={ref}
					label={label ?? getLabel(getValues, name)}
					//error={error?.message}
					className={cn({ [cls.indents]: !rest.hidden })}
				/>
			}
		</>
	);
};

export const FormTextEditor = forwardRef(FormTextEditorBase);

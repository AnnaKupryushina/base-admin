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
  formPath?: string;
}

const FormTextEditorBase = (
  { name, label, formPath, isRegister = true, ...rest }: FormTextEditorProps,
  ref: RefObject<ReactQuill>,
): JSX.Element => {
  const {
    control,
    getValues,
    formState: { errors },
    trigger,
  } = useFormContext();

  const path = `${formPath}.` ?? name;

  return (
    <>
      {isRegister ? (
        <Controller
          name={name}
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextEditor
              {...rest}
              {...field}
              label={label ?? getLabel(getValues, path)}
              error={error?.message}
              className={cn({ [cls.indents]: !rest.hidden })}
              onChange={(value: string) => {
                field.onChange(value);
                trigger();
              }}
            />
          )}
        />
      ) : (
        <TextEditor
          {...rest}
          name={name}
          ref={ref}
          label={label ?? getLabel(getValues, path)}
          error={errors?.[name]?.message as string}
          className={cn({ [cls.indents]: !rest.hidden })}
        />
      )}
    </>
  );
};

export const FormTextEditor = forwardRef(FormTextEditorBase);

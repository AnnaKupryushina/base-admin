import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { CheckBoxGroup } from 'shared/ui/CheckBox/CheckBoxGroup';

import { getLabel, getOptions } from '../utils';

import cls from '../Form.module.scss';

export interface FormCheckBoxProps {
  name: string;
  label?: string;
  isRegister?: boolean;
  formPath?: string;
  hidden?: boolean;
  disabled?: boolean;
}

export const FormCheckBoxGroup = ({ name, formPath, hidden, isRegister = true, ...restProps }: FormCheckBoxProps) => {
  const {
    control,
    register,
    getValues,
    formState: { errors },
    trigger,
  } = useFormContext();

  const path = `${formPath}.` ?? name;

  return isRegister ? (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        return (
          <CheckBoxGroup
            {...restProps}
            {...register(name)}
            {...field}
            label={getLabel(getValues, path)}
            options={getOptions(getValues, path)}
            onChange={(value: string[]) => {
              field.onChange(value);
              trigger();
            }}
            error={error?.message}
            hidden={hidden}
            className={cn({ [cls.indents]: !hidden })}
          />
        );
      }}
    />
  ) : (
    <CheckBoxGroup
      {...restProps}
      label={getLabel(getValues, path)}
      options={getOptions(getValues, path)}
      hidden={hidden}
      className={cn({ [cls.indents]: !hidden })}
      error={errors?.[name]?.message as string}
    />
  );
};

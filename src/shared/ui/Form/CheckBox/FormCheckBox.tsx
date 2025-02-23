import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { UncontrolledCheckBox, CheckBoxProps, CheckBox } from '../../CheckBox';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormCheckBoxProps extends CheckBoxProps {
  name: string;
  label?: string;
  isRegister?: boolean;
  formPath?: string;
}

export const FormCheckBox = ({ name, label, formPath, isRegister = true, className, ...rest }: FormCheckBoxProps) => {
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
          <CheckBox
            {...rest}
            {...register(name)}
            {...field}
            onChange={(value: boolean) => {
              field.onChange(value);
              trigger();
            }}
            label={label ?? getLabel(getValues, path)}
            error={error?.message}
            className={cn(className, { [cls.indents]: !rest.hidden })}
          />
        );
      }}
    />
  ) : (
    <UncontrolledCheckBox
      {...rest}
      value={undefined}
      onChange={undefined}
      label={label ?? getLabel(getValues, path)}
      error={errors?.[name]?.message as string}
      className={cn(className, { [cls.indents]: !rest.hidden })}
    />
  );
};

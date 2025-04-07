import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { Input, InputProps } from '../../Input/ControlledInput';
import { Input as UncontrolledInput } from '../../Input/UncontrolledInput';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormInputProps extends InputProps {
  name: string;
  label?: string;
  isRegister?: boolean;
  formPath?: string;
}

export const FormInput = ({
  name,
  label,
  formPath,
  className,
  isRegister = true,
  ...rest
}: FormInputProps): JSX.Element => {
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
          <Input
            {...rest}
            {...register(name)}
            {...field}
            onChange={(value: string) => {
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
    <UncontrolledInput
      {...rest}
      onChange={undefined}
      label={label ?? getLabel(getValues, path)}
      error={errors?.[name]?.message as string}
      className={cn(className, { [cls.indents]: !rest.hidden })}
    />
  );
};

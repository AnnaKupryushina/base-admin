import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { getSubstrBeforeLastDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { OptionValue, SelectItem } from 'shared/ui/Select/type';

import { Select, SelectProps } from '../../Select/ControlledSelect';
import { BlockPath } from '../types';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormSelectProps<T extends OptionValue> extends Omit<SelectProps<T>, 'label' | 'options' | 'size'> {
  name: string;
  label?: string;
  options?: SelectItem<T>[];
  isRegister?: boolean;
}

export const FormSelect = <T extends OptionValue>({
  name,
  label,
  options,
  isRegister = true,
  className,
  ...rest
}: FormSelectProps<T>): JSX.Element => {
  const {
    control,
    register,
    getValues,
    formState: { errors },
    trigger,
  } = useFormContext();

  return isRegister ? (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        return (
          <Select
            {...rest}
            {...register(name)}
            {...field}
            onChange={(value: string) => {
              field.onChange(value);
              trigger();
            }}
            label={label ?? getLabel(getValues, name)}
            options={options ?? getValues(`${getSubstrBeforeLastDot(name)}.${BlockPath.Options}`)}
            error={error?.message}
            className={cn(className, { [cls.indents]: !rest.hidden })}
          />
        );
      }}
    />
  ) : (
    <Select
      {...rest}
      label={label ?? getLabel(getValues, name)}
      options={options ?? getValues(`${getSubstrBeforeLastDot(name)}.${BlockPath.Options}`)}
      error={errors?.[name]?.message as string}
      className={cn({ [cls.indents]: !rest.hidden })}
    />
  );
};

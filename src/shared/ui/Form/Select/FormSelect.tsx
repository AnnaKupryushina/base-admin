import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { OptionValue, SelectItem } from 'shared/ui/Select/type';

import { Select, SelectProps } from '../../Select/UncontrolledSelect';
import { Select as SelectC } from '../../Select/ControlledSelect';
import { getLabel, getOptions } from '../utils';

import cls from '../Form.module.scss';

export interface FormSelectProps<T extends OptionValue> extends Omit<SelectProps<T>, 'label' | 'options' | 'size'> {
  name: string;
  label?: string;
  options?: SelectItem<T>[];
  isRegister?: boolean;
  formPath?: string;
}

export const FormSelect = <T extends OptionValue>({
  name,
  label,
  formPath,
  options,
  isRegister = true,
  ...rest
}: FormSelectProps<T>): JSX.Element => {
  const {
    getValues,
    register,
    control,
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
          <SelectC
            {...rest}
            {...register(name)}
            {...field}
            label={label ?? getLabel(getValues, path)}
            options={options ?? ['', ...getOptions(getValues, path)]}
            error={error?.message}
            className={cn({ [cls.indents]: !rest.hidden })}
            onChange={(value: unknown) => {
              field.onChange(value);
              trigger();
            }}
            defaultValue={String(field.value)} //?
          />
        );
      }}
    />
  ) : (
    <Select
      {...rest}
      label={label ?? getLabel(getValues, path)}
      options={options ?? ['', ...getOptions(getValues, path)]}
      error={errors?.[name]?.message as string}
      className={cn({ [cls.indents]: !rest.hidden })}
    />
  );
};

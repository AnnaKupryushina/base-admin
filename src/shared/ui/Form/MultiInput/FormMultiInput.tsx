import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';
import Select from 'react-select/dist/declarations/src/Select';

import { CreatableSelect, CreatableSelectProps } from '../../Select/CreatableSelect/CreatableSelect';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormInputProps extends CreatableSelectProps {
  name: string;
  label?: string;
  hidden: boolean;
}

const FormMultiInputBase = (
  {
    //TODO check and fix
    name,
    label,
    hidden,
    ...rest
  }: FormInputProps,
  ref: RefObject<Select>,
): JSX.Element => {
  const { control, getValues } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <CreatableSelect
          {...rest}
          {...field}
          ref={ref}
          label={label ?? getLabel(getValues, name)}
          //error={error?.message}
          className={cn({ [cls.indents]: !hidden })}
          hidden={hidden}
        />
      )}
    />
  );
};

export const FormMultiInput = forwardRef(FormMultiInputBase);

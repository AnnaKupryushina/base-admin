import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';
import Select from 'react-select/dist/declarations/src/Select';

import { CreatableSelect, CreatableSelectProps } from '../../Select/CreatableSelect/CreatableSelect';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormSelectProps extends CreatableSelectProps {
  name: string;
  label?: string;
  hidden: boolean;
  isMulti?: boolean;
  isRegister?: boolean;
  formPath?: string;
}

const FormMultiSelectBase = (
  { name, label, formPath, hidden, isRegister = true, ...rest }: FormSelectProps,
  ref: RefObject<Select>,
): JSX.Element => {
  const { control, getValues, trigger } = useFormContext();

  const path = `${formPath}.` ?? name;

  return (
    <>
      {isRegister ? (
        <Controller
          name={name}
          control={control}
          defaultValue={[]}
          render={({ field, fieldState: { error } }) => (
            <CreatableSelect
              {...rest}
              {...field}
              onChange={(value: string) => {
                field.onChange(value);
                trigger();
              }}
              label={label ?? getLabel(getValues, path)}
              error={error?.message}
              className={cn({ [cls.indents]: !hidden })}
              hidden={hidden}
            />
          )}
        />
      ) : (
        <CreatableSelect
          {...rest}
          ref={ref}
          label={label ?? getLabel(getValues, path)}
          //error={error?.message}
          className={cn({ [cls.indents]: !hidden })}
          hidden={hidden}
        />
      )}
    </>
  );
};

export const FormMultiSelect = forwardRef(FormMultiSelectBase);

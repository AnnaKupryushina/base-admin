import { ChangeEvent, RefObject, forwardRef } from 'react';

import { Input as UncontrolledInput, InputProps as UncontrolledInputProps } from './UncontrolledInput';

export interface InputProps extends Omit<UncontrolledInputProps, 'value' | 'onChange'> {
  value?: string | number;
  onChange?: (value: string | number) => void;
}

export const Input = forwardRef(({ value, onChange, ...otherProps }: InputProps, ref: RefObject<HTMLInputElement>) => {
  const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    let value = event.target.value;

    if (otherProps.type === 'number') {
      value = value.replace(/,/g, '.');

      const validPattern = /^[-]?[0-9]+([.]?[0-9]+)?(\/[0-9]+([.]?[0-9]+)?)?$/;

      if (validPattern.test(value)) {
        onChange?.(value);
      } else if (value === '') {
        onChange?.(undefined);
      }
    } else {
      onChange?.(value);
    }
  };

  return (
    <UncontrolledInput
      {...otherProps}
      value={value ?? ''}
      onChange={onChangeHandler}
      type={otherProps.type}
      ref={ref}
    />
  );
});

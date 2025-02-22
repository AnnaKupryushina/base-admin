import { ChangeEvent, InputHTMLAttributes, RefObject, forwardRef } from 'react';

import cls from './Radio.module.scss';
import { Error } from '../Error/Error';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  value?: string | number;
  onChange?: (value: string) => void;
  label?: string;
  error?: string;
}

export const Radio = forwardRef(
  ({ onChange, label, error, name, value, checked, ...otherProps }: RadioProps, ref: RefObject<HTMLInputElement>) => {
    const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
      onChange?.(event.target.value);
    };

    return (
      <div className={cls.radio}>
        <input
          {...otherProps}
          type="radio"
          id={name}
          name={name}
          value={value}
          checked={checked}
          onChange={onChangeHandler}
          ref={ref}
        />
        <label htmlFor={name} className={cls.label}>
          {label}
        </label>
        {!otherProps.hidden && <Error error={error} />}
      </div>
    );
  },
);

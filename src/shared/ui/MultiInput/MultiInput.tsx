import { InputHTMLAttributes, ChangeEvent, RefObject, forwardRef } from 'react';
import cn from 'classnames';

import { Error } from '../Error/Error';

import cls from './MultiInput.module.scss';

export interface MultiInputProps extends Omit<InputHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange'> {
  className?: string;
  value?: string[];
  onChange?: (value: string) => void;
  label?: string;
  error?: string;
}

export const MultiInput = forwardRef(
  (
    { className, value = [], onChange, label, error, name, ...otherProps }: MultiInputProps,
    ref: RefObject<HTMLTextAreaElement>,
  ) => {
    const onChangeHandler = (event: ChangeEvent<HTMLTextAreaElement>) => {
      onChange?.(event.target.value);
    };

    return (
      <>
        {label && (
          <label htmlFor={`${name}-MultiInput`} className={cls.label}>
            {label}
          </label>
        )}
        <textarea
          {...otherProps}
          ref={ref}
          className={cn(cls.MultiInput, className)}
          id={`${name}-MultiInput`}
          name={name}
          value={value ?? ''}
          onChange={onChangeHandler}
        />
        {!otherProps.hidden && <Error error={error} />}
      </>
    );
  },
);

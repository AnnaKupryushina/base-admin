import { InputHTMLAttributes, RefObject, forwardRef } from 'react';
import cn from 'classnames';

import { Error } from '../Error/Error';

import cls from './Input.module.scss';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  type?: string;
  label?: string;
  error?: string;
}

export const Input = forwardRef(
  (
    { className, type = 'text', label, error, name, hidden, ...otherProps }: InputProps,
    ref: RefObject<HTMLInputElement>,
  ) => {
    return (
      <div className={className}>
        {label && !hidden && (
          <label htmlFor={`${name}-input`} className={cls.label}>
            {label}
          </label>
        )}
        <input
          {...otherProps}
          ref={ref}
          className={cn(cls.input)}
          id={`${name}-input`}
          name={name}
          type={type}
          hidden={hidden}
        />
        {!hidden && <Error error={error} />}
      </div>
    );
  },
);

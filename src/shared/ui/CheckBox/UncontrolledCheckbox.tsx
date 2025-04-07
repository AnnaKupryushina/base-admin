import { InputHTMLAttributes, RefObject, forwardRef } from 'react';
import cn from 'classnames';

import { Error } from '../Error/Error';

import cls from './CheckBox.module.scss';

export interface CheckBoxProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  label?: string;
  error?: string;
}

export const UncontrolledCheckBox = forwardRef(
  ({ className, label, error, name, hidden, ...otherProps }: CheckBoxProps, ref: RefObject<HTMLInputElement>) => {
    return (
      <div className={cn(className, { [cls.hidden]: hidden })}>
        <input {...otherProps} type="checkbox" id={name} name={name} ref={ref} />
        <label htmlFor={name} className={cls.label}>
          {label}
        </label>
        {!hidden && <Error error={error} />}
      </div>
    );
  },
);

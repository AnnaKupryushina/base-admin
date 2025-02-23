import { SelectHTMLAttributes, RefObject, forwardRef, useState } from 'react';
import cn from 'classnames';

import { OptionValue, SelectItem } from './type';
import { Error } from '../Error/Error';

import cls from './Select.module.scss';

export enum SelectTheme {
  Clear = 'clear',
  ClearInverted = 'clearInverted',
  Outlined = 'outlined',
  Contained = 'contained',
  ContainedInverted = 'containedInverted',
}

export enum SelectSize {
  L = 'size_l',
  M = 'size_m',
  S = 'size_s',
}

export interface SelectProps<T extends OptionValue> extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  className?: string;
  options: SelectItem<T>[];
  theme?: SelectTheme;
  size?: SelectSize;
  disabled?: boolean;
  label: string;
  name?: string;
  error?: string;
}

const ClickableSelect = <T extends OptionValue>(
  { className, options = [], theme, size, disabled, label, name, error, hidden, ...otherProps }: SelectProps<T>,
  ref: RefObject<HTMLSelectElement>,
) => {
  const [showDescription, setShowDescription] = useState(false);

  return (
    <div className={className}>
      {label && !hidden && (
        <label htmlFor={name} className={cls.label}>
          {label}
        </label>
      )}
      <select
        {...otherProps}
        ref={ref}
        name={name}
        id={name}
        className={cn(cls.select, cls[theme], cls[size], { [cls.disabled]: disabled })}
        disabled={disabled}
        hidden={hidden}>
        {options.map(option => {
          const element = {
            value: typeof option === 'string' ? option : option.value,
            label: typeof option === 'string' ? option : option.label,
            description: typeof option === 'string' ? '' : option.description,
          };

          return (
            <option
              key={String(element.value)}
              value={element.value}
              onMouseEnter={() => setShowDescription(true)}
              onMouseLeave={() => setShowDescription(false)}
              data-description={element.description}>
              {element.label}
            </option>
          );
        })}
      </select>
      {!hidden && <Error error={error} />}
    </div>
  );
};

export const Select = forwardRef(ClickableSelect) as <T extends OptionValue>(
  props: SelectProps<T> & { ref?: React.ForwardedRef<HTMLSelectElement> },
) => ReturnType<typeof ClickableSelect>;

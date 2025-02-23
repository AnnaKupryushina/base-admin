import { InputHTMLAttributes, RefObject, forwardRef } from 'react';
import cn from 'classnames';

import { OptionValue, SelectItem } from 'shared/ui/Select/type';
import { Error } from 'shared/ui/Error/Error';

import { Radio } from '../Radio';

import cls from '../Radio.module.scss';

export interface RadioGroupProps<T extends OptionValue>
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  className?: string;
  label?: string;
  error?: string;
  options?: SelectItem<T>[];
  onChange?: (value: string) => void;
  value?: string;
}

const ClickableRadioGroup = <T extends OptionValue>(
  { className, label, error, options = [], hidden, value, ...otherProps }: RadioGroupProps<T>,
  ref: RefObject<HTMLInputElement>,
) => {
  return (
    <div className={cn(className, { [cls.hidden]: hidden })}>
      <legend>{label}</legend>
      <>
        {options.map(option => {
          const element = {
            value: typeof option === 'string' ? option : option.value,
            label: typeof option === 'string' ? option : option.label,
            description: typeof option === 'string' ? '' : option.description,
          };

          return (
            <Radio
              {...otherProps}
              key={String(element.value)}
              value={element.value}
              label={`${element.value}`}
              checked={value === element.value}
              ref={ref}
            />
          );
        })}
      </>
      {!hidden && <Error error={error} />}
    </div>
  );
};

export const RadioGroup = forwardRef(ClickableRadioGroup) as <T extends OptionValue>(
  props: RadioGroupProps<T> & { ref?: React.ForwardedRef<HTMLInputElement> },
) => ReturnType<typeof ClickableRadioGroup>;

import { ChangeEvent, RefObject, forwardRef } from 'react';
import cn from 'classnames';

import { UncontrolledCheckBox } from './UncontrolledCheckbox';
import { Error } from '../Error/Error';

import cls from './CheckBox.module.scss';

export interface CheckBoxProps {
  label?: string;
  options: string[];
  hidden?: boolean;
  disabled?: boolean;
  className?: string;
  error?: string;
  onChange?: (value: string[]) => void;
  value?: string[];
}

export const CheckBoxGroup = forwardRef(
  (
    { hidden, label, options, className, error, value = [], onChange, ...restProps }: CheckBoxProps,
    ref: RefObject<HTMLInputElement>,
  ) => {
    const onChangeHandler = (event: ChangeEvent<HTMLInputElement>, element: string) => {
      let valueNew = [...value];

      if (event.target.checked) {
        valueNew = [...valueNew, element];
      } else {
        valueNew = valueNew.filter(item => element !== item);
      }

      onChange?.(valueNew);
    };

    return (
      <div className={cn(className, { [cls.hidden]: hidden })}>
        <span>{label}</span>
        {options.map(element => (
          <UncontrolledCheckBox
            {...restProps}
            ref={ref}
            key={element}
            onChange={e => onChangeHandler(e, element)}
            checked={value.includes(element)}
            label={element}
          />
        ))}
        {!hidden && <Error error={error} />}
      </div>
    );
  },
);

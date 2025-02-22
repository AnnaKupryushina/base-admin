import { ChangeEvent, RefObject, forwardRef } from 'react';

import { UncontrolledCheckBox, CheckBoxProps as UncontrolledCheckBoxProps } from './UncontrolledCheckbox';

export interface CheckBoxProps extends Omit<UncontrolledCheckBoxProps, 'value' | 'onChange'> {
  onChange?: (value: boolean) => void;
  value?: boolean;
}

export const CheckBox = forwardRef(
  (
    {
      onChange,
      value,
      //error,
      ...otherProps
    }: CheckBoxProps,
    ref: RefObject<HTMLInputElement>,
  ) => {
    const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
      onChange?.(event.target.checked);
    };

    return <UncontrolledCheckBox {...otherProps} onChange={onChangeHandler} checked={value} ref={ref} />;
  },
);

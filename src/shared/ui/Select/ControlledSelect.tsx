import { forwardRef, RefObject, useEffect, useState, useRef, useMemo } from 'react';
import SelectComponent, { CSSObjectWithLabel, GroupBase } from 'react-select';
import Props from 'react-select/dist/declarations/src/Select';
import cn from 'classnames';

import { OptionValue, SelectItem } from './type';
import { SelectSize, SelectTheme } from './UncontrolledSelect';

import cls from './Select.module.scss';

export const elipsesBreakStyles = {
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitLineClamp: '2',
  WebkitBoxOrient: 'vertical' as const,
  wordWrap: 'break-word' as const,
  maxHeight: '60px',
};

export const styles = {
  option: (provided: CSSObjectWithLabel) => ({
    ...provided,
    ...elipsesBreakStyles,
  }),
};

export interface SelectProps<T extends OptionValue> {
  value?: T;
  onChange?: (value: T) => void;
  options: (SelectItem<T> | string)[];
  label: string;
  error?: string;
  removeEmpty?: boolean;
  theme?: SelectTheme;
  size?: SelectSize;
  disabled?: boolean;
  hidden?: boolean;
  defaultValue?: SelectItem<T>;
  className?: string;
}

const ClickableSelect = <T extends OptionValue>(
  {
    value,
    onChange,
    defaultValue,
    removeEmpty = false,
    theme = SelectTheme.Outlined,
    size = SelectSize.S,
    disabled,
    className,
    hidden,
    label,
    ...otherProps
  }: SelectProps<T>,
  ref: RefObject<Props<SelectItem<T>, false, GroupBase<SelectItem<T>>>>,
) => {
  const options1 = useMemo(() => {
    return otherProps.options.map(option =>
      typeof option === 'string' ? { value: option, label: option } : option,
    ) as SelectItem<T>[];
  }, [otherProps.options]);

  const [_options, setOptions] = useState<SelectItem<T>[]>(options1);

  const firstSet = useRef(true);

  const onChangeHandler = (option: SelectItem<T>) => {
    const value = typeof option === 'string' ? option : option.value;
    onChange?.(value);
  };

  useEffect(() => {
    if (value && removeEmpty && firstSet.current) {
      setOptions(options1.filter(option => option.value !== null));
      firstSet.current = false;
    } else if (!removeEmpty) {
      setOptions(options1);
    }
  }, [options1, removeEmpty, value]);

  return (
    <div className={cn(className, cls[theme], cls[size], { [cls.hidden]: hidden })}>
      {label && (
        <label className={cls.label} id={label} htmlFor={`${label}-input`}>
          {label}
        </label>
      )}
      <SelectComponent<SelectItem<T>>
        {...otherProps}
        isDisabled={disabled}
        aria-labelledby={label}
        inputId={`${label}-input`}
        classNames={{ control: () => cn(cls.creatsbleSelect) }}
        defaultValue={_options.find(option => option.value === value) ?? defaultValue}
        onChange={onChangeHandler}
        getOptionLabel={option => option.label}
        getOptionValue={option => option.value as string}
        options={_options}
        ref={ref}
        menuPortalTarget={document.getElementById('portal-target')}
        styles={styles}
      />
    </div>
  );
};

export const Select = forwardRef(ClickableSelect) as <T extends OptionValue>(
  props: SelectProps<T> & { ref?: React.ForwardedRef<Props<T, false, GroupBase<T>>> },
) => ReturnType<typeof ClickableSelect>;

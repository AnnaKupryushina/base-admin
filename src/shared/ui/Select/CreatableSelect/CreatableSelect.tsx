import { RefObject, forwardRef, useState } from 'react';
import { CSSObjectWithLabel, GroupBase, StylesConfig } from 'react-select';
import CreateSelect, { CreatableProps } from 'react-select/creatable';
import Select from 'react-select/dist/declarations/src/Select';
import cn from 'classnames';

import { Colors } from 'shared/const/colors';
import { Error } from 'shared/ui/Error/Error';

import { SelectItem } from '../type';
import { elipsesBreakStyles } from '../ControlledSelect';

import cls from '../Select.module.scss';

const colourStyles: StylesConfig<SelectItem<string>, true> = {
  control: styles => ({ ...styles, backgroundColor: 'white' }),
  option: (styles, { data, isDisabled, isFocused, isSelected }) => {
    return {
      ...styles,
      border: `1px solid ${Colors.Accent}`,
      ...elipsesBreakStyles,
      // color: '#ccc',
      // 	? '#ccc'
      // 	: isSelected
      // 		? '#ccc'
      // 		: isFocused
      // 			? '#ccc'
      // 			: undefined,
      // 		color: isDisabled
      // 			? '#ccc'
      // 			: isSelected
      // 				? '#ccc'
      // 				: 'black',
      // 		cursor: isDisabled ? 'not-allowed' : 'default',

      // ':active': {
      // 	...styles[':active'],
      // 	backgroundColor: !isDisabled
      // 		? isSelected
      // 			? data.color
      // 			: '#ccc'
      // 		: undefined,
      // },
    };
  },
  multiValueLabel: (styles: CSSObjectWithLabel) => ({
    ...styles,
    backgroundColor: 'white',
    color: Colors.Accent,
    border: `1px solid ${Colors.Accent}`,
    borderRadius: 'unset',
    borderTopLeftRadius: '5px',
    borderBottomLeftRadius: '5px',
    padding: 'none',
    paddingLeft: '13px',
    paddingRight: '13px',
  }),
  multiValueRemove: (styles: CSSObjectWithLabel) => ({
    ...styles,
    backgroundColor: 'white',
    color: Colors.Accent,
    border: `1px solid ${Colors.Accent}`,
    borderRadius: 'unset',
    borderTopRightRadius: '5px',
    borderBottomRightRadius: '5px',
    borderLeft: 'none',
    // ':hover': {
    // 	backgroundColor: Colors.Accent,
    // 	color: 'white',
    //color: Colors.Accent,
    //},
  }),
  placeholder: (styles: CSSObjectWithLabel) => ({
    ...styles,
    color: Colors.Grey,
  }),
};

const getOption = (value: string): Option => ({ id: value, label: value });

interface Option {
  id: string;
  label: string;
}

export interface CreatableSelectProps
  extends Omit<CreatableProps<Option, true, GroupBase<Option>>, 'onChange' | 'isMulti' | 'value'> {
  initialOptions?: Option[];
  label?: string;
  className?: string;
  name?: string;
  onChange?: (value: string[] | string) => void;
  value?: string[] | string;
  hidden: boolean;
  isMulti?: boolean;
  error?: string;
}

export const CreatableSelect = forwardRef(
  (
    {
      //extend reusable select component
      initialOptions = [],
      label,
      className,
      name,
      onChange,
      value,
      hidden,
      isMulti = false,
      error,
      ...rest
    }: CreatableSelectProps,
    ref: RefObject<Select>,
  ) => {
    const [options, setOptions] = useState(initialOptions);

    const handleChange = (value: Option | Option[]) => {
      onChange(Array.isArray(value) ? value.map(element => element.id) : value.id);
    };

    const onCreateOption = (created: string) => {
      const trimedCreated = created.trim();

      if (!trimedCreated) return;

      const newOption = getOption(created.trim());

      setOptions([...options, { ...newOption }]);

      const newValue = isMulti
        ? typeof value === 'string'
          ? [newOption.id]
          : [...(value ?? []), newOption.id]
        : newOption.id;

      onChange(newValue);
    };

    const cleanValue = (value?: string | string[]) => {
      if (typeof value === 'string' && value?.length && !isMulti) {
        return options.find(option => option.id === value);
      } else if (isMulti) {
        return typeof value === 'string'
          ? [{ id: value, label: value }]
          : value?.map(element => ({ id: element, label: element }));
      }
    };

    return (
      <div className={cn(className, { [cls.hidden]: hidden })}>
        {label && (
          <label htmlFor={name} className={cls.label}>
            {label}
          </label>
        )}
        <CreateSelect
          {...rest}
          isMulti={isMulti}
          ref={ref}
          name={name}
          options={options}
          value={cleanValue(value)}
          onChange={handleChange}
          onCreateOption={onCreateOption}
          classNames={{ control: () => cls.creatsbleSelect }}
          styles={colourStyles}
          isSearchable
          placeholder="выберите или создайте"
          getOptionValue={(option: Option) => option.id}
          getOptionLabel={(option: Option) => option.label}
          getNewOptionData={(inputValue, optionLabel) => ({
            id: optionLabel,
            label: inputValue,
            __isNew__: true,
          })}
          isClearable
          menuPortalTarget={document.getElementById('portal-target')}
        />
        <Error error={error} />
      </div>
    );
  },
);

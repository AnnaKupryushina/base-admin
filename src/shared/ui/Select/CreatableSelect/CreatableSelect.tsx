import { RefObject, forwardRef, useState } from 'react';
import { CSSObjectWithLabel, GroupBase, StylesConfig } from 'react-select';
import CreateSelect, { CreatableProps } from 'react-select/creatable';
import Select from 'react-select/dist/declarations/src/Select';
import cn from 'classnames';

import { Colors } from 'shared/const/colors';

import { SelectItem } from '../type';

import cls from '../Select.module.scss';

const colourStyles: StylesConfig<SelectItem, true> = {
	control: (styles) => ({ ...styles, backgroundColor: 'white' }),
	option: (styles, { data, isDisabled, isFocused, isSelected }) => {

		return {
			...styles,
			border: `1px solid ${Colors.Accent}`,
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

const getOption = (value: string): Option => ({ value, label: value });

interface Option {
	label: string;
	value: string;
}

export interface CreatableSelectProps extends Omit<CreatableProps<Option, true, GroupBase<Option>>, 'onChange' | 'isMulti' | 'value'> {
    initialOptions?: Option[];
	label?: string;
	className?: string;
	name?: string;
	onChange?: (value: Option[] | Option) => void;
	value?: Option[];
	hidden: boolean;
	isMulti?: boolean;
}

export const CreatableSelect = forwardRef(({
	initialOptions = [],
	label,
	className,
	name,
	onChange,
	value,
	hidden,
	isMulti = false,
	...rest
}: CreatableSelectProps, ref: RefObject<Select>) => {
	const [options, setOptions] = useState(initialOptions);

	const onCreateOption = (created: string) => {
		const newOption = getOption(created);

		onChange?.(isMulti ? [...(value ?? []), { ...newOption }] : { ...newOption });
		setOptions([...options, { ...newOption }]);
	};

	return (
		<div className={cn(className, { [cls.hidden]: hidden })}>
			{label &&
				<label htmlFor={name} className={cls.label}>{label}</label>
			}
			<CreateSelect
				{...rest}
				isMulti={isMulti}
				ref={ref}
				name={name}
				options={options}
				value={value}
				onChange={onChange}
				onCreateOption={onCreateOption}
				classNames={{ control: () => cls.creatsbleSelect }}
				styles={colourStyles}
				isSearchable
				placeholder='выберите или создайте'
				getOptionValue={(option: Option) => option.label}
				getOptionLabel={(option: Option) => option.value}
				getNewOptionData={(inputValue, optionLabel) => ({
					id: optionLabel,
					name: inputValue,
					__isNew__: true
				})}
				//isClearable
			/>
		</div>
	);
});

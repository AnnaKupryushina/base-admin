import { forwardRef, RefObject, useEffect, useState, useRef, useMemo } from 'react';
import SelectComponent, { GroupBase } from 'react-select';
import Props from 'react-select/dist/declarations/src/Select';
import cn from 'classnames';

import { OptionValue, SelectItem } from './type';
import { SelectSize, SelectTheme } from './UncontrolledSelect';

import cls from './Select.module.scss';

export interface SelectProps<T extends OptionValue> extends Omit<Props, 'value' | 'onChange' | 'size' | 'isClearable' | 'formatOptionLabel'> {
	value?: T;
	onChange?: (value: T | string) => void;
	options: (SelectItem<T> | string)[];
	label: string;
	error?: string;
	removeEmpty?: boolean;
	theme?: SelectTheme;
	size?: SelectSize;
	disabled?: boolean;
	hidden?: boolean;
	defaultValue?: string;
	className?: string;
}

const ClickableSelect = <T extends OptionValue>({
	value,
	onChange,
	defaultValue,
	removeEmpty = false,
	theme,
	size,
	disabled,
	className,
	hidden,
	...otherProps
}: SelectProps<T>, ref: RefObject<Props<(SelectItem<T>), false, GroupBase<(SelectItem<T>)>>>) => {
	const options1 = useMemo(() => {
		return otherProps.options.map(option => typeof option === 'string' ? { value: option, label: option } : option) as SelectItem<T>[];
	}, [otherProps.options]);

	const [_options, setOptions] = useState<SelectItem<T>[]>(options1);

	const firstSet = useRef(true);

	const onChangeHandler = (option: (SelectItem<T> | string)) => {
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
			{otherProps.label &&
				<label className={cls.label} id={otherProps.label} htmlFor={`${otherProps.label}-input`}>
					{otherProps.label}
				</label>
			}
			<SelectComponent<SelectItem<T>>
				{...otherProps}
				isDisabled={disabled}
				aria-labelledby={otherProps.label}
				inputId={`${otherProps.label}-input`}
				classNames={{ control: () => cn(cls.creatsbleSelect) }}
				defaultValue={_options.find(option => option.value === value ?? defaultValue)}
				onChange={onChangeHandler}
				getOptionLabel={option => option.label}
				getOptionValue={option => option.value as string}
				options={_options}
				ref={ref}
			/>
		</div>
	);
};

export const Select = forwardRef(ClickableSelect) as <T extends OptionValue>(
	props: SelectProps<T> & { ref?: React.ForwardedRef<Props<(SelectItem<T>), false, GroupBase<(SelectItem<T>)>>> }
) => ReturnType<typeof ClickableSelect>;

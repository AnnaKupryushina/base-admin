import { SelectHTMLAttributes, RefObject, forwardRef, useState, Fragment, useEffect } from 'react';
import cn from 'classnames';

import { SelectItem } from './type';

import cls from './Select.module.scss';
import { Error } from '../Error/Error';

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
	S = 'size_s'
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
	className?: string;
	options: (string | SelectItem)[];
	theme?: SelectTheme;
	size?: SelectSize;
	disabled?: boolean;
	label: string;
	name?: string;
	error?: string;
}

export const Select = forwardRef(({
	className,
	options = [],
	theme,
	size,
	disabled,
	label,
	name,
	error,
	hidden,
	...otherProps
}: SelectProps, ref: RefObject<HTMLSelectElement>) => {
	const [showDescription, setShowDescription] = useState(false);

	return (
		<div className={className}>
			{label && !hidden &&
				<label htmlFor={name} className={cls.label}>{label}</label>
			}
			<select
				ref={ref}
				name={name}
				id={name}
				className={cn(cls.select, cls[theme], cls[size], { [cls.disabled]: disabled })}
				disabled={disabled}
				hidden={hidden}
				{ ...otherProps }
			>
				{options.map(option => {
					const element = {
						value: typeof option === 'string' ? option : option.value,
						label: typeof option === 'string' ? option : option.label,
						description: typeof option === 'string' ? '' : option.description,
					};

					return (
						// <optgroup key={element.value} className={cls.description}>
						<option
							key={element.value}
							value={element.value}
							onMouseEnter={() => setShowDescription(true)}
							onMouseLeave={() => setShowDescription(false)}
							data-description={element.description}
						>
							{element.label}
						</option>
					// {/* <option disabled className={cn(cls.description, cls.hidden, { [cls.hidden]: showDescription })}>{element.description}</option> */}
						// </optgroup>
					);
				})}
			</select>
			<Error error={error} />
			{/* {error && <div role='alert'>{error}</div>} */}
		</div>
	);
});

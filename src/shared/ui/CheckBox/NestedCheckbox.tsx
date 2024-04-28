import { useCallback, useMemo, useRef, useState } from 'react';

import {  Toggle } from 'shared/ui/Toggle/Toggle';

import { NestedItem } from './type';

import cls from './CheckBox.module.scss';
//import { useNested } from './useNested';

interface NestedCheckBoxProps {
	label?: string;
	nested?: NestedItem[];
	checked?: boolean;
	onChange?: (checked: boolean) => void;
	numericPrefix?: string;
}

export const NestedCheckBox = ({
	label,
	nested,
	checked: propChecked = false,
	onChange,
	numericPrefix = '',
}: NestedCheckBoxProps) => {
	// const {
	// 	checked,
	// 	isIntermediate,
	// 	//toggleBlock,
	// 	onChange1,
	// 	handleToggle,
	// } = useNested({ nested, checked: propChecked });

	const [nestedS, setNested] = useState(new Array(nested?.length).fill(propChecked ?? false));

	const prevChecked = useRef(false);

	const checked = useMemo(() => {
		const states = new Set(nestedS);

		if (states.size > 1) {
			return prevChecked.current;
		} else {
			if (states.has(true)) {
				prevChecked.current = true;
				return true;
			} else if (states.has(false)) {
				prevChecked.current = false;
				return false;
			}
		}
	}, [nestedS]);

	const isIntermediate = useMemo(() => new Set(nestedS).size > 1, [nestedS]);

	const handleToggle = useCallback(() => {
		const newChecked = !checked;

		onChange?.(newChecked);
		setNested(new Array(nested?.length).fill(newChecked));
	}, [checked, nested?.length, onChange]);

	return (
		<div className={cls.nestedWrapper}>
			<div className={cls.nestedElement}>
				<label>
					{numericPrefix && <span className={cls.prefix}>{numericPrefix + '.'}</span>}
					{label}
				</label>
				<Toggle checked={checked} onChange={handleToggle} isIntermediate={isIntermediate} />
			</div>
			{nested?.map((item, index) => (
				<NestedCheckBox
					key={`${index}${checked}`}
					label={item.title}
					nested={item.nested}
					checked={checked}
					numericPrefix={numericPrefix ? `${numericPrefix}.${index + 1}` : `${index + 1}`}
					onChange={(value) => {
						//onChange1(index, value);
						onChange(value);
						setNested(items => {

							const newItems = [...items];
							newItems[index] = value;

							return newItems;
						});
					}}
				/>
			))}
		</div>
	);
};

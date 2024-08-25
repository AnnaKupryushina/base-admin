import { Dispatch, RefObject, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { Toggle } from 'shared/ui/Toggle/Toggle';

import cls from './CheckBox.module.scss';

interface NestedItem {
	title?: string;
	name?: string;
	nested?: NestedItem[];
}

interface NestedCheckBoxProps {
	containerClassName?: string;
	className?: string;
	label: string;
	index: number;
	parentElNumber: string;
	items?: NestedItem[];
	topChecked?: { parent: boolean, value: boolean };
	topNested?: (boolean | null)[];
	setTopNested?: Dispatch<React.SetStateAction<(boolean | null)[]>>;
	topPrevTopChecked?: RefObject<boolean>;
	setTopTopNested?: Dispatch<React.SetStateAction<(boolean | null)[]>>;
	topIndex?: number;
}

export const NestedCheckBox = memo(({
	containerClassName,
	className,
	label,
	index,
	parentElNumber = '',
	items,
	topChecked: topPropChecked = { parent: false, value: false },
	topNested,
	setTopNested,
	topPrevTopChecked,
	setTopTopNested,
	topIndex,
}: NestedCheckBoxProps) => {
	const [nested, setNested] = useState(new Array(items?.length).fill(topPropChecked.parent));



	// if (label === 'Управление пользователями') {
	// 	console.log(2, topPropChecked);

	// 	console.log(2, nested);
	// }

	useEffect(() => {
		if (topPropChecked.parent === true && topPropChecked.value === true) {
			setNested(nested => nested.map(() => true));
		} 
	}, [topPropChecked]);

	const prevTopChecked = useRef(false);

	const checked = useMemo(() => {
		const { value, parent } = getChecked(nested, prevTopChecked.current);

		prevTopChecked.current = typeof value === 'boolean' ? value : prevTopChecked.current;

		return { value, parent };
	}, [nested]);

	if (label === 'Организационная структура') {
		console.log(1, topPropChecked);

		console.log(1, nested, checked);
	}

	if (label === 'Управление пользователями') {
		console.log(4, checked);
	}


	const isIntermediate = checked.value === null;

	const onChange = useCallback(() => {
		setNested(items => items.map(() => !checked.value));

		if (topNested) {
			label === 'Управление пользователями' && console.log(3, topNested);
			const newTopNested = [...topNested];
			const value = isIntermediate ? null : !checked.parent;
	
			newTopNested[index] = value;
	
			setTopNested?.(newTopNested);
	
			setTopTopNested?.(items => {
				const newNested = [...items];
	
				const { value } = getChecked(newTopNested, topPrevTopChecked?.current);
	
				newNested[topIndex] = value;
	
				return newNested;
			});
		}
	}, [checked, setTopNested, topNested, topIndex, setTopTopNested]);

	return (
		<div className={containerClassName}>
			<div className={className}>
				<Toggle
					checked={checked.parent}
					onChange={onChange}
					isIntermediate={isIntermediate}
				/>
				<label className={cls.label}>
					{parentElNumber && <span>{`${parentElNumber} `}</span>}
					{label}
				</label>
			</div>
			{items &&
				<div className={cls.nestedPermissionBlock}>
					{items.map((nestedItem: NestedItem, indexEl: number) => {
						return (
							<div
								className={cls.nestedPermissionItem}
								key={`${indexEl}${checked.parent}`}
							>
								<NestedCheckBox
									containerClassName={cls.nestedWrapper}
									className={cls.nestedElement}
									label={nestedItem.title}
									parentElNumber={`${parentElNumber}.${indexEl + 1}`}
									items={nestedItem.nested}
									index={indexEl}
									topChecked={checked}
									topNested={nested}
									setTopNested={setNested}
									topPrevTopChecked={prevTopChecked}
									topIndex={index}
									setTopTopNested={setTopNested}
								/>
							</div>
						);
					})}
				</div>
			}
		</div>
	);
});

const getChecked = (nested: boolean[], parent: boolean) => {
	const states = new Set(nested);

	if (states.has(null) || states.size > 1) {

		return { value: null, parent };
	} else {
		if (states.has(true)) {

			return { value: true, parent: true };
		} else if (states.has(false)) {

			return { value: false, parent: false };
		}
	}
}

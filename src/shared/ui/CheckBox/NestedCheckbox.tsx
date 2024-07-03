import { Dispatch, RefObject, memo, useCallback, useMemo, useRef, useState } from 'react';

import { Toggle } from 'shared/ui/Toggle/Toggle';

import cls from './CheckBox.module.scss';

interface NestedItem {
	title?: string;
	name?: string;
	nested?: NestedItem[];
}

interface NestedCheckBoxProps {
	label: string;
	items?: NestedItem[];
	topChecked?: { parent: boolean, value: boolean };
	parentElNumber: string;
	index: number;
	setTopNested?: Dispatch<React.SetStateAction<(boolean | undefined)[]>>;
	topNested?: (boolean | undefined)[];
	containerClassName?: string;
	className?: string;
	topPrevTopChecked?: RefObject<boolean>;
	setTopTopNested?: Dispatch<React.SetStateAction<(boolean | undefined)[]>>;
	topIndex?: number;
}

export const NestedCheckBox = memo(({
	index,
	parentElNumber = '',
	label,
	items,
	topChecked: topPropChecked = { parent: false, value: false },
	setTopNested,
	topNested,
	containerClassName,
	className,
	topPrevTopChecked,
	setTopTopNested,
	topIndex,
}: NestedCheckBoxProps) => {
	const [nested, setNested] = useState(new Array(items?.length).fill(topPropChecked.parent));

	const prevTopChecked = useRef(false);

	const checked = useMemo(() => {
		const { value, parent } = getChecked(nested, prevTopChecked.current);

		prevTopChecked.current = typeof value === 'boolean' ? value : prevTopChecked.current;

		return { value, parent };
	}, [nested]);

	const isIntermediate = checked.value === undefined;

	const onChange = useCallback(() => {
		setNested(items => items.map(() => !checked.value));

		if (topNested) {
			const newTopNested = [...topNested];
			const value = isIntermediate ? undefined : !checked.parent;
	
			newTopNested[index] = value;
	
			setTopNested?.(newTopNested);
	
			setTopTopNested?.(items => {
				const newNested = [...items];
	
				const { value } = getChecked(newTopNested, topPrevTopChecked?.current);
	
				newNested[topIndex] = value;
	
				return newNested;
			});
		}
	}, [checked, setTopNested, topNested, topPrevTopChecked?.current]);

	return (
		<div className={containerClassName}>
			<div className={className}>
				<Toggle
					checked={checked.parent}
					onChange={onChange}
					isIntermediate={isIntermediate}
				/>
				<label className={cls.label}>
					{parentElNumber && <span >{`${parentElNumber} `}</span>}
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
									topChecked={checked}
									index={indexEl}
									setTopNested={setNested}
									topNested={nested}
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

	if (states.has(undefined) || states.size > 1) {

		return { value: undefined, parent };
	} else {
		if (states.has(true)) {

			return { value: true, parent: true };
		} else if (states.has(false)) {

			return { value: false, parent: false };
		}
	}
}

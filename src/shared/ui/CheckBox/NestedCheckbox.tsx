import { Dispatch, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { Toggle } from 'shared/ui/Toggle/Toggle';

import cls from './NestedCheckbox.module.scss';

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
	topChecked?: boolean | null;
	topNested?: (boolean | null)[];
	setTopNested?: Dispatch<React.SetStateAction<(boolean | null)[]>>;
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
	topChecked,
	topNested,
	setTopNested,
	setTopTopNested,
	topIndex,
}: NestedCheckBoxProps) => {
	const [nested, setNested] = useState(new Array(items?.length).fill(topChecked ?? false));

	const prevChecked = useRef(false);

	useEffect(() => {
		if (topChecked === true) {
			setNested(nested => nested.map(() => true));
		} 
	}, [topChecked]);

	const checked = useMemo(() => getChecked(nested), [nested]);

	const isIntermediate = checked === null;

	const resetNestedElements = useMemo(() => {
		const reset = checked === null ? prevChecked.current : checked;

		prevChecked.current = reset;

		return reset;
	}, [checked]);

	const onChange = useCallback(() => {
		setNested(items => items.map(() => !checked));

		if (topNested) {
			const newTopNested = [...topNested];
			const value = isIntermediate && checked ? null : !checked;
			newTopNested[index] = value;

			setTopNested?.(newTopNested);
	
			setTopTopNested?.(items => {
				const newNested = [...items];
				const value = getChecked(newTopNested);
				newNested[topIndex] = value;
	
				return newNested;
			});
		}
	}, [checked, setTopNested, topNested, topIndex, setTopTopNested, isIntermediate, index]);

	return (
		<div className={containerClassName}>
			<div className={className}>
				<Toggle
					checked={checked}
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
								key={`${nestedItem.title}${resetNestedElements}`}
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

const getChecked = (nested: (boolean | null)[]) => {
	const states = new Set(nested);

	if (states.has(null) || states.size > 1) {

		return null;
	} else {
		if (states.has(true)) {

			return true;
		} else if (states.has(false)) {

			return false;
		}
	}
}

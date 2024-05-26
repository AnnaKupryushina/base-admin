import { Dispatch, memo, useCallback, useMemo, useRef, useState } from 'react';

import { NestedCheckBox } from 'shared/ui/CheckBox/NestedCheckbox';
import { Toggle } from 'shared/ui/Toggle/Toggle';

import { useNested } from '../CheckBox/useNested';

import cls from './PermissionBlock.module.scss';

interface NestedItem {
	title?: string;
	name?: string;
	nested?: NestedItem[];
}

interface BlockData {
	title: string;
	nested?: NestedItem[];
}
interface BlockProps {
	blockIndex: number;
	blockData: BlockData;
	parentNumericPrefix?: string;
}

export const PermissionBlock = ({ blockIndex, blockData, parentNumericPrefix = '' }: BlockProps) => {
	// const {
	// 	checked,
	// 	isIntermediate,
	// 	toggleBlock,
	// 	onChange1,
	// } = useNested({ nested: blockData.nested, checked: false });
	const [nested, setNested] = useState(new Array(blockData.nested.length).fill(false));

	const numericPrefix = parentNumericPrefix ? `${parentNumericPrefix}.${blockIndex + 1}` : `${blockIndex + 1}`;

	const prevChecked = useRef(false);

	const checked = useMemo(() => {
		const states = new Set(nested);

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
	}, [nested]);

	const isIntermediate = useMemo(() => new Set(nested).size > 1, [nested]);

	const toggleBlock = useCallback(() => {
		setNested(new Array(nested?.length).fill(!checked));
	}, [nested, checked]);

	return (
		<div className={cls.permissionBlock}>
			<div className={cls.permissionHeader}>
				<Toggle checked={checked} onChange={toggleBlock} isIntermediate={isIntermediate} />
				<h2>{numericPrefix}. {blockData.title}</h2>
			</div>
			{blockData.nested &&
				<div className={cls.nestedPermissionBlock}>
					{blockData.nested.map((nestedItem: NestedItem, index: number) => {
						return (
							<div className={cls.nestedPermissionItem} key={index}>
								<NestedCheckBoxMemo
									index={index}
									setNested={setNested}
									nestedItem={nestedItem}
									checked={checked}
									numericPrefix={`${numericPrefix}.${index + 1}`}
								/>
							</div>
						);
					})}
				</div>
			}
		</div>
	);
};

interface NestedCheckBoxMemoProps {
	index: number;
	checked: boolean;
	setNested: Dispatch<React.SetStateAction<boolean[]>>;
	nestedItem: NestedItem;
	numericPrefix: string;
}

const NestedCheckBoxMemo = memo(({ index, checked, setNested, nestedItem, numericPrefix }: NestedCheckBoxMemoProps) => {
	const onChnage = useCallback((value: boolean) => {
		setNested(items => {
			const newItems = [...items];
			newItems[index] = value;

			return newItems;
		});
	}, [])

	return (
		<NestedCheckBox
			label={nestedItem.title}
			nested={nestedItem.nested}
			checked={checked}
			numericPrefix={`${numericPrefix}.${index + 1}`}
			onChange={onChnage}
		/>
	);
})

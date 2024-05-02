import { useCallback, useMemo, useRef, useState } from 'react';

import { NestedCheckBox } from 'shared/ui/CheckBox/NestedCheckbox';
import { Toggle } from 'shared/ui/Toggle/Toggle';

import cls from './PermissionBlock.module.scss';
import { useNested } from '../CheckBox/useNested';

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

	const toggleBlock = () => {
		setNested(new Array(nested?.length).fill(!checked));
	};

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
								<NestedCheckBox
									key={`${index}${checked}`}
									label={nestedItem.title}
									nested={nestedItem.nested}
									checked={checked}
									numericPrefix={`${numericPrefix}.${index + 1}`}
									onChange={(value: boolean) => {
										setNested(items => {
											const newItems = [...items];
											newItems[index] = value;

											return newItems;
										});
									}}
								/>
							</div>
						);
					})}
				</div>
			}
		</div>
	);
};

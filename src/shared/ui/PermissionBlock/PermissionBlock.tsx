import { NestedCheckBox } from 'shared/ui/CheckBox/NestedCheckbox';
import Toggle from 'shared/ui/Toggle/Toggle';

import { useToggle } from '../../lib/hooks/useToggle';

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
	const [checked, toggleBlock] = useToggle(false);
	const numericPrefix = parentNumericPrefix ? `${parentNumericPrefix}.${blockIndex + 1}` : `${blockIndex + 1}`;

	return (
		<div className={cls.permissionBlock}>
			<div className={cls.permissionHeader}>
				<h2>{numericPrefix}. {blockData.title}</h2>
				<Toggle checked={checked} onChange={toggleBlock} />
			</div>
			{blockData.nested &&
				<div className={cls.nestedPermissionBlock}>
					{blockData.nested.map((nestedItem: NestedItem, index: number) => (
						<div className={cls.nestedPermissionItem} key={index}>
							<NestedCheckBox
								key={`${index}${checked}`}
								label={nestedItem.title}
								nested={nestedItem.nested}
								checked={checked}
								numericPrefix={`${numericPrefix}.${index + 1}`}
							/>
						</div>
					))}
				</div>
			}
		</div>
	);
};

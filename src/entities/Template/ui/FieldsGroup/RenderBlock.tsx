import { memo } from 'react';

import './FieldsGroup/FieldsGroup.module.scss';
import { Block, BlockType } from 'entities/Template/model/types/Template';
import { Input } from 'shared/ui/Input/Input';

interface RenderBlockProps {
    hash: string;
    item: Block;
}

export const RenderBlock = memo(({ hash, item }: RenderBlockProps) => {
	switch (item?.type) {

	case BlockType.Input:
		return (
			<Input
				value={item?.value}
				label={item?.label}
				className='form__indent'
			/>
		);
	default:
		throw new Error('The block has an unexpected type');
	}
});

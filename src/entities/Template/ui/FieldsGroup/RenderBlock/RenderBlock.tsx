/* eslint-disable indent */

import { Input } from '../../Blocks/Input/Input';
import { Select } from '../../Blocks/Select/Select';
import { BlockType } from '../../../model/types/Template';
import { TextBlock } from '../../Blocks/TextBlock/TextBlock';
import { Label } from '../../Blocks/Label/Label';
import { CheckBox } from '../../Blocks/CheckBox/CheckBox';
import { RadioGroup } from '../../Blocks/RadioGroup/RadioGroup';

//import cls from './RenderBlock.module.scss';

interface RenderBlockProps {
    hash: string;
	type: BlockType;
}

export const RenderBlock = ({ hash, type }: RenderBlockProps) => {
	switch (type) {
		case BlockType.Input:
			return (
				<Input name={hash} />
			);
		case BlockType.Select:
			return (
				<Select name={hash} />
			);
		case BlockType.TextEditor:
			return (
				<TextBlock name={hash} />
			);
		case BlockType.Date:
			return (
				<Input name={hash} type={'date'} />
			);
		case BlockType.DateTime:
			return (
				<Input name={hash} type={'datetime-local'} />
			);
		case BlockType.Number:
			return (
				<Input name={hash} type={'number'} />
			);
		case BlockType.Label:
			return (
				<Label name={hash} />
			);
		case BlockType.CheckBox:
			return (
				<CheckBox name={hash} />
			);
		case BlockType.RadioButton:
			return (
				<RadioGroup name={hash} />
			);
		case BlockType.File:
			return (
				<Input name={hash} type={'file'} />
			);
		default:
			return null;
	}
};

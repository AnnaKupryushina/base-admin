import { BlockName, BlockType } from 'entities/Template/model/types/Template';

export const blockTypes = [
	{ value: BlockType.Input, label: BlockName.Input },
	{ value: BlockType.Select, label: BlockName.Select },
	{ value: BlockType.TextEditor, label: BlockName.TextEditor },
	{ value: BlockType.Date, label: BlockName.Date },
	{ value: BlockType.DateTime, label: BlockName.DateTime },
	{ value: BlockType.Number, label: BlockName.Number },
	{ value: BlockType.Label, label: BlockName.Label },
	{ value: BlockType.CheckBox, label: BlockName.CheckBox },
	{ value: BlockType.RadioButton, label: BlockName.RadioButton },
	{ value: BlockType.File, label: BlockName.File },
];

export const blockTypesOptions = [{ value: '', label: '' }, ...blockTypes];

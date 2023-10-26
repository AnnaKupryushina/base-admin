import { BlockName, BlockType } from 'entities/Template/model/types/Template';

export const blockTypes = [
	{ value: BlockType.Input, displayName: BlockName.Input },
	{ value: BlockType.Select, displayName: BlockName.Select },
	{ value: BlockType.TextEditor, displayName: BlockName.TextEditor },
	{ value: BlockType.Date, displayName: BlockName.Date },
	{ value: BlockType.DateTime, displayName: BlockName.DateTime },
	{ value: BlockType.Number, displayName: BlockName.Number },
	{ value: BlockType.Label, displayName: BlockName.Label },
	{ value: BlockType.CheckBox, displayName: BlockName.CheckBox },
	{ value: BlockType.RadioButton, displayName: BlockName.RadioButton },
	{ value: BlockType.File, displayName: BlockName.File },
];

export const blockTypesOptions = [{ value: '', displayName: '' }, ...blockTypes];

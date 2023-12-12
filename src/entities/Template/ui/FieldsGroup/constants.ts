import { BlockDescription, BlockName, BlockType } from 'entities/Template/model/types/Template';

export const blockTypes = [
	{ value: BlockType.Input, label: BlockName.Input, description: BlockDescription.Input },
	{ value: BlockType.Select, label: BlockName.Select, description: BlockDescription.Select },
	{ value: BlockType.TextEditor, label: BlockName.TextEditor, description: BlockDescription.TextEditor },
	{ value: BlockType.Date, label: BlockName.Date, description: BlockDescription.Date },
	{ value: BlockType.DateTime, label: BlockName.DateTime, description: BlockDescription.DateTime },
	{ value: BlockType.Number, label: BlockName.Number, description: BlockDescription.Number },
	{ value: BlockType.Label, label: BlockName.Label, description: BlockDescription.Label },
	{ value: BlockType.CheckBox, label: BlockName.CheckBox, description: BlockDescription.CheckBox },
	{ value: BlockType.RadioButton, label: BlockName.RadioButton, description: BlockDescription.RadioButton },
	{ value: BlockType.File, label: BlockName.File, description: BlockDescription.File },
];

export const blockTypesOptions: {
	value: BlockType | null;
	label: BlockName | string;
	description?: BlockDescription;
}[] = [{ value: null, label: '' }, ...blockTypes];

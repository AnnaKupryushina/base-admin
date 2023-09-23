import { Dayjs } from 'dayjs';

import { User } from 'entities/User';  //?
 
export enum BlockType {
    Input = 'input',
    TextEditor = 'textEditor',
    Select = 'select',
    DateTime = 'dateTime',
    Date = 'date',
    CheckBox = 'checkBox',
    RadioButton = 'radioButton',
    Number = 'number',
    User = 'user',
    UserMultiple = 'userMultiple',
    Label = 'label',
    File = 'file'
    //список выбора ?
    //выбор группы ?
    //сортировщик проектов ?
    //хранение формулы ?
}

export interface BlockBase {
    id: string;
    type: BlockType;
    label: string;
}

export interface InputBlock extends BlockBase {
    type: BlockType.Input;
    value: string;
}

export interface TextEditorBlock extends BlockBase {
    type: BlockType.TextEditor;
    value: string;
}

export interface SelectBlock extends BlockBase {
    type: BlockType.Select;
    value: { id: string, value: string }[];
}

export interface DateTimeBlock extends BlockBase {
    type: BlockType.DateTime;
    value: Dayjs;
}

export interface DateBlock extends BlockBase {
    type: BlockType.Date;
    value: Dayjs;
}

export interface CheckBoxBlock extends BlockBase {
    type: BlockType.CheckBox;
    value: { id: string, label: string }[];
}

export interface RadioButtonBlock extends BlockBase {
    type: BlockType.RadioButton;
    value: string;
}

export interface NumberBlock extends BlockBase {
    type: BlockType.Number;
    value: number;
}

export interface UserBlock extends BlockBase {
    type: BlockType.User;
    value: User;
}

export interface UserMultipleBlock extends BlockBase {
    type: BlockType.UserMultiple;
    value: User[];
}

export interface LabelBlock extends BlockBase {
    type: BlockType.Label;
    value: string;
}

export interface FileBlock extends BlockBase {
    type: BlockType.File;
    value: string;
}

export type Block = 
    InputBlock | 
    TextEditorBlock | 
    SelectBlock | 
    DateTimeBlock | 
    DateBlock | 
    CheckBoxBlock |   
    RadioButtonBlock | 
    NumberBlock | 
    UserBlock |
    UserMultipleBlock | 
    LabelBlock | 
    FileBlock;

export enum TemplateType {

}

export interface Template {
    id: string;
    title: string;
    createdAt: Dayjs;
    type: TemplateType;
    order: string[];
    blocks: Record<string, Block>;
}

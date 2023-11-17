import { Dayjs } from 'dayjs';

export enum BlockType {
    Input,
    TextEditor,
    Select,
    DateTime,
    Date,
    CheckBox,
    RadioButton,
    Number,
    Label,
    File,
    //User = 'user',
    //UserMultiple = 'userMultiple',
    //список выбора ?
    //выбор группы юзеров
    //сортировщик проектов ?
    //хранение формулы ?
}

export enum BlockName {
    Input = 'инпут',
    TextEditor = 'текст co стилями',
    Select = 'селект',
    DateTime = 'дата время',
    Date = 'дата',
    CheckBox = 'чекбокс',
    RadioButton = 'группа радио кнопок',
    Number = 'число',
    Label = 'лэйбл',
    File = 'файл',
    //User = 'пользователь',
    //UserMultiple = 'маршрут из пользователей',
    //выбор группы ?
    //сортировщик проектов ?
    //хранение формулы ?
}

export enum BlockDescription {
    Input = 'это блок для ввода короткого текста без стилей максимальная длина 255 символов',
    TextEditor = 'это блок для ввода длинного текста с возможностью добавления стилей',
    Select = 'дропдаун с вариантами для выбора',
    DateTime = 'дата и время',
    Date = 'дата',
    CheckBox = 'один чекбокс',
    RadioButton = 'группа радио кнопок, можно выбрать только один вариант',
    Number = 'числовое поле',
    Label = 'лэйбл',
    File = 'поле для загрузки файлов',
    //User = 'пользователь',
    //UserMultiple = 'маршрут из пользователей',
    //выбор группы ?
    //сортировщик проектов ?
    //хранение формулы ?
}

export interface BlockBase {
    id?: string;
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
    options: string;
    value: string;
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
    value: string;
}

export interface RadioButtonBlock extends BlockBase {
    type: BlockType.RadioButton;
    options: string;
    value: string;
}

export interface NumberBlock extends BlockBase {
    type: BlockType.Number;
    value: number;
}

// export interface UserBlock extends BlockBase {
//     type: BlockType.User;
//     value: string;
// }

// export interface UserMultipleBlock extends BlockBase {
//     type: BlockType.UserMultiple;
//     value: string;
// }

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
    //UserBlock | // TODO
    //UserMultipleBlock | // TODO
    LabelBlock |
    FileBlock;

export interface Template {
    id: string;
    title: string;
    createdAt: Dayjs;
    order: string[];
    blocks: Record<string, Block>;
}

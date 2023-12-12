export type OptionValue = string | number;

export type SelectItem<T extends OptionValue> = {
	value: T;
	label: string;
	description?: string;
};

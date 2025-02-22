export type SelectItem<T extends OptionValue> = {
  value: T;
  label: string;
  description?: string;
};

export type OptionValue = string | number | null;

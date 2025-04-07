export type SelectItem<T extends OptionValue> = {
  value: T;
  label: string;
  description?: string;
  active?: boolean;
};

export type OptionValue = string | number | null | boolean;

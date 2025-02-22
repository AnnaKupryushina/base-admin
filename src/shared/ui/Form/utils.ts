import { FieldValues, UseFormGetValues } from 'react-hook-form';

import { getSubstrBeforeLastDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';

import { BlockPath } from './types';

export const getLabel = (getValues: UseFormGetValues<FieldValues>, name: string) => {
  const value = getValues(`${getSubstrBeforeLastDot(name)}.${BlockPath.Label}`);

  return value && typeof value === 'string' ? value : value?.[BlockPath.Label];
};

export const getOptions = (getValues: UseFormGetValues<FieldValues>, name: string) => {
  const value = getValues(`${getSubstrBeforeLastDot(name)}.${BlockPath.Options}`);

  return value ?? [];
};

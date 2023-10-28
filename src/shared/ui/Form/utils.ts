import { FieldValues, UseFormGetValues } from 'react-hook-form';

import { getSubstrBeforeDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';

import { BlockPath } from './types';

export const getLabel = (getValues: UseFormGetValues<FieldValues>, name: string) => {
	const value = getValues(`${getSubstrBeforeDot(name)}.${BlockPath.Label}`);

	return (value && typeof value === 'string') ? value : value?.[BlockPath.Label];
};

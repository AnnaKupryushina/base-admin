import { FieldValues, UseFormGetValues } from 'react-hook-form';

import { getSubstrBeforeLastDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';

import { BlockPath, ValidationPath } from './types';

export const getLabel = (getValues: UseFormGetValues<FieldValues>, name: string) => {
	const value = getValues(`${getSubstrBeforeLastDot(name)}.${BlockPath.Label}`);

	return (value && typeof value === 'string') ? value : value?.[BlockPath.Label];
};

export const getValidation = (getValues: UseFormGetValues<FieldValues>, name: string) => {
	const value = getValues(`${getSubstrBeforeLastDot(name)}.${ValidationPath}`);

	//console.log(value);

	//return (value && typeof value === 'string') ? value : value?.[BlockPath.Label];
	return value;
};


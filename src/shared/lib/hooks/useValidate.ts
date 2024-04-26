import { useCallback, useState } from 'react';

import { MAX_LENGTH_255, REQUIRED_FIELD } from 'shared/const/validationErrors';

export const useValidate = (hasValidation: boolean) => {
	const [error, setError] = useState('');

	const validate = useCallback((value: string) => {
		const requiredError = value ? '' : REQUIRED_FIELD;
		const lengthError = value.length < 256 ? '' : MAX_LENGTH_255;
		const error = requiredError || lengthError;

		setError(error);
	}, []);

	return hasValidation ? { error, validate } : {};
};

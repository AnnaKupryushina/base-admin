import { useCallback, useEffect, useState } from 'react';

import { MAX_LENGTH_255, REQUIRED_FIELD } from 'shared/const/validationErrors';

export const useValidate = (hasValidation: boolean, onSubmitError?: string) => {
  const [error, setError] = useState('');

  useEffect(() => {
    onSubmitError && setError(onSubmitError);
  }, [onSubmitError]);

  const validate = useCallback((value: string) => {
    const requiredError = value ? '' : REQUIRED_FIELD;
    const lengthError = value.length < 256 ? '' : MAX_LENGTH_255;
    const error = requiredError || lengthError;

    setError(error);
  }, []);

  return hasValidation ? { error, validate } : {};
};

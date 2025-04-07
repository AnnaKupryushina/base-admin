import { useEffect, useState } from 'react';

import { debouncedCallback } from '../helpers/debouncedCallback';

export const useDebounceValue = <T>({ initial, value }: { initial: T; value: T }) => {
  const [debouncedValue, setDebouncedValue] = useState(initial);

  useEffect(() => {
    const addStep = () => {
      setDebouncedValue(value);
    };

    const debounced = debouncedCallback(addStep);

    debounced('');
  }, [value]);

  return debouncedValue;
};

import { MutableRefObject, useRef, useCallback } from 'react';

interface useDebouncedCallbackProps<T> {
  callBack: (options: T) => void;
  time?: number;
}

export const useDebouncedCallback = <T>({ callBack, time = 300 }: useDebouncedCallbackProps<T>) => {
  const timeout = useRef() as MutableRefObject<ReturnType<typeof setTimeout>>;

  const handleDebounceCallback = useCallback(
    (options: T) => {
      clearTimeout(timeout.current);

      timeout.current = setTimeout(() => {
        callBack(options);
      }, time);
    },
    [callBack, time],
  );

  return handleDebounceCallback;
};

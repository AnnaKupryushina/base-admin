let timeout: ReturnType<typeof setTimeout>;

export const debouncedCallback = <T>(callBack: (options?: T) => void, time = 300) => {
  const handleDebounceCallback = (options: T) => {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      callBack(options);
    }, time);
  };

  return handleDebounceCallback;
};

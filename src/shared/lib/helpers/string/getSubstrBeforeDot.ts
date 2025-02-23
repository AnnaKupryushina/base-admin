export const getSubstrBeforeLastDot = (value: string) => {
  const regexp = /.\w+$/;

  return value.replace(regexp, '');
};

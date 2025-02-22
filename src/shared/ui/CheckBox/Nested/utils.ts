import { Dispatch, SetStateAction } from 'react';

export const getChecked = (nested: (boolean | null)[]) => {
  const states = new Set(nested);

  if (states.has(null) || states.size > 1) {
    return null;
  } else {
    if (states.has(true)) {
      return true;
    } else if (states.has(false)) {
      return false;
    }
  }
};

export const handleTopNested = (
  newTopNested: boolean[],
  setNested?: Dispatch<SetStateAction<(boolean | null)[]>>,
  topIndex?: number,
) => {
  setNested?.(items => {
    const newNested = [...items];
    const value = getChecked(newTopNested);
    newNested[topIndex] = value;

    return newNested;
  });
};

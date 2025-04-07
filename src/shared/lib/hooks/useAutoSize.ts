import { useEffect } from 'react';

import { useContainerDimensions } from './useContainerDimensions';

export const useAutosizeTextArea = (textAreaRef: HTMLTextAreaElement | null, value: string) => {
  const { width } = useContainerDimensions(textAreaRef);

  useEffect(() => {
    if (textAreaRef) {
      textAreaRef.style.height = '0px';
      const scrollHeight = textAreaRef.scrollHeight;

      textAreaRef.style.height = scrollHeight + 2 + 'px';
    }
  }, [textAreaRef, value, width]);
};

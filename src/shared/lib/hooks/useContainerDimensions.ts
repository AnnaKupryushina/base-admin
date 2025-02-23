import { useEffect, useState } from 'react';

import { debouncedCallback } from '../helpers/debouncedCallback';

export const useContainerDimensions = <T extends HTMLElement>(myRef: T) => {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const getDimensions = () => ({
      width: myRef.offsetWidth,
      height: myRef.offsetHeight,
    });

    const handleResize = () => {
      if (myRef) {
        setDimensions(getDimensions());
      }
    };

    const callBack = debouncedCallback(handleResize);

    window.addEventListener('resize', callBack);

    return () => {
      window.removeEventListener('resize', callBack);
    };
  }, [myRef]);

  return dimensions;
};

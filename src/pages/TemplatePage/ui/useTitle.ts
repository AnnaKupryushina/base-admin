import { useEffect, useMemo, useState } from 'react';

import { Template } from 'entities/Template/model/types/Template';

export const useTitle = (initialValues: Template) => {
  const [title, setTitle] = useState(initialValues.title);

  useEffect(() => {
    initialValues.title && setTitle(initialValues.title);
  }, [initialValues.title]);

  const initialValuesWithTitle = useMemo(() => ({ ...initialValues, title }), [initialValues, title]);

  return { initialValuesWithTitle, title, setTitle };
};

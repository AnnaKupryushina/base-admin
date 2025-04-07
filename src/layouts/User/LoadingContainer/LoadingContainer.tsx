import { PropsWithChildren } from 'react';
import { useSelector } from 'react-redux';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';
import { Loader } from 'shared/ui/Loader';

export const LoadingContainer = ({
  getElements,
  children,
}: PropsWithChildren<{ getElements: (state: StateSchema) => boolean }>) => {
  const isLoading = useSelector(getElements);

  return isLoading ? <Loader /> : children;
};

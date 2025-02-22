import { AsyncThunkAction } from '@reduxjs/toolkit';
import { useEffect } from 'react';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';

export function useData<T>(action: { payload: T; type: string } | AsyncThunkAction<T, unknown, unknown>) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(action);
  }, [dispatch, action]);
}

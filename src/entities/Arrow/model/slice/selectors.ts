import { createSelector } from '@reduxjs/toolkit';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

import { initialState } from './ArrowSlice';

export const getArrows = createSelector(
	(state: StateSchema) => state.arrows.arrows,
	(state) => state ??  initialState.arrows,
);

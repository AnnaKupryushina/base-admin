import { configureStore, ReducersMapObject } from '@reduxjs/toolkit';

import { userReducer } from 'entities/User';
import { loginReducer } from 'features/AuthByUsername';

import { StateSchema } from './StateSchema';

export function createReduxStore(initialState?: StateSchema) {
	const rootReducers: ReducersMapObject<StateSchema> = {
		user: userReducer,
		loginForm: loginReducer,
	};

	const store = configureStore<StateSchema>({
		reducer: rootReducers,
		devTools: true, //__IS_DEV__
		preloadedState: initialState,
	});

	//store.reducerManager = reducerManager;

	return store;
}

export type AppDispatch = ReturnType<typeof createReduxStore>['dispatch'];

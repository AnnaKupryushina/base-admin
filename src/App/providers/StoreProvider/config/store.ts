import { CombinedState, configureStore, Reducer, ReducersMapObject } from '@reduxjs/toolkit';

import { $api } from 'shared/api/api';
import { authReducer } from 'features/Authorization/model/slice/authSlice';
import { userReducer } from 'entities/User';
import { templateReducer } from 'entities/Template/model/slice/templateSlice';
import { templatesReducer } from 'entities/Template/model/slice/templatesSlice';
import { templateTitleReducer } from 'entities/Template/model/slice/templatesTitleSlice';
import { DocumentsReducer } from 'entities/Template/model/slice/documentsSlice';
import { paginationReducer } from 'entities/Pagination/model/slice/paginationSlice';
import { arrowsReducer } from 'entities/Arrow/model/slice/ArrowSlice';

import { StateSchema, ThunkExtraArg } from './StateSchema';
import { createReducerManager } from './reducerManager';

export function createReduxStore(
  //initialState?: StateSchema,
  asyncReducers?: ReducersMapObject<StateSchema>,
) {
  const rootReducers: ReducersMapObject<StateSchema> = {
    ...asyncReducers,
    user: userReducer,
    template: templateReducer,
    templatesPage: templatesReducer,
    templateTitle: templateTitleReducer,
    documents: DocumentsReducer,
    pagination: paginationReducer,
    arrows: arrowsReducer,
    auth: authReducer,
  };

  const reducerManager = createReducerManager(rootReducers);

  const extraArgument: ThunkExtraArg = {
    api: $api,
  };

  const store = configureStore({
    reducer: reducerManager.reduce as Reducer<CombinedState<StateSchema>>,
    devTools: __IS_DEV__,
    //preloadedState: initialState,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({
        thunk: {
          extraArgument,
        },
      }),
  });

  //store.reducerManager = reducerManager;

  return store;
}

export type AppDispatch = ReturnType<typeof createReduxStore>['dispatch'];

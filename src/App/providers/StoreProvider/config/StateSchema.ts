import { AnyAction, CombinedState, EnhancedStore, Reducer, ReducersMapObject } from '@reduxjs/toolkit';
import { AxiosInstance } from 'axios';
import { Arrows } from 'entities/Arrow/model/slice/ArrowSlice';

import { PageAbleSchema } from 'entities/Pagination/model/slice/paginationSlice';
import { TemplateSchema } from 'entities/Template';
import { DocumentsSchema } from 'entities/Template/model/types/DocumentsSchema';
import { TemplatesSchema, TemplatesTitleSchema } from 'entities/Template/model/types/TemplateSchema';
import { UserSchema } from 'entities/User';
import { LoginScheme } from 'features/AuthByUsername';

export interface StateSchema {
	user: UserSchema;
	loginForm?: LoginScheme;
	template?: TemplateSchema;
	templatesPage: TemplatesSchema;
	templatesSelect: TemplatesTitleSchema;
	documents: DocumentsSchema;
	pagination: PageAbleSchema;
	arrows: Arrows;
}

export type StateSchemaKey = keyof StateSchema;
export type MountedReducers = OptionalRecord<StateSchemaKey, boolean>;

export interface ReducerManager {
	getReducerMap: () => ReducersMapObject<StateSchema>;
	reduce: (state: StateSchema, action: AnyAction) => CombinedState<StateSchema>;
	add: (key: StateSchemaKey, reducer: Reducer) => void;
	remove: (key: StateSchemaKey) => void;
	getMountedReducers: () => MountedReducers;
}

export interface ReduxStoreWithManager extends EnhancedStore<StateSchema> {
	reducerManager: ReducerManager;
}

export interface ThunkExtraArg {
	api: AxiosInstance;
}

export interface ThunkConfig<T> {
	rejectValue: T;
	extra: ThunkExtraArg;
	state: StateSchema;
}

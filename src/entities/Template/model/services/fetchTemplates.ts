import { createAsyncThunk } from '@reduxjs/toolkit';
import { ThunkConfig } from 'app/providers/StoreProvider';

import { Template } from '../types/Template';

export const fetchTemplates = createAsyncThunk<
Template[],
void,
ThunkConfig<string>
>(
	'template/fetchTemplates',
	async (_, thunkApi) => {
		const { extra, rejectWithValue } = thunkApi;

		try {
			const response = await extra.api.get<Template[]>('/template');

			if (!response.data) {
				//throw new Error();

				return [];
			}

			return response.data;
		} catch (e) {
			return rejectWithValue(e.message);
		}
	},
);

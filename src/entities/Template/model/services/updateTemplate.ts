import { createAsyncThunk } from '@reduxjs/toolkit';
import { ThunkConfig } from 'app/providers/StoreProvider';

import { Template } from '../types/Template';
import { getTemplate } from '../selectors';

export const updateTemplate = createAsyncThunk<
Template,
void,
ThunkConfig<string>
>(
	'template/updateTemplate',
	async (_, thunkApi) => {
		const { extra, rejectWithValue, getState } = thunkApi;

		const formData = getTemplate(getState());

		try {
			const response = await extra.api.put<Template>(
				`/template/${formData?.id}`,
				formData,
			);

			if (!response.data) {
				throw new Error();
			}

			return response.data;
		} catch (e) {
			return rejectWithValue(e.message);
		}
	},
);

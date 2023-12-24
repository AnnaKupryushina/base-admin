import { createAsyncThunk } from '@reduxjs/toolkit';
import { ThunkConfig } from 'app/providers/StoreProvider';

import { Template } from '../types/Template';

export const deleteTemplate = createAsyncThunk<
Template,
string,
ThunkConfig<string>
>(
	'template/delete', //change
	async (templateId, thunkApi) => {
		const { extra, rejectWithValue } = thunkApi;

		try {
			const response = await extra.api.delete<Template>(`/template/${templateId}`);

			if (!response.data) {
				throw new Error();
			}

			return response.data;
		} catch (e) {
			console.log(e.message);
			return rejectWithValue(e.message);
		}
	},
);

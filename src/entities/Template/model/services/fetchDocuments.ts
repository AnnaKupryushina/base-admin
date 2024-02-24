import { createAsyncThunk } from '@reduxjs/toolkit';

import { ThunkConfig } from 'app/providers/StoreProvider';
import { PageAble } from 'shared/models/Pageable';
import { showErrorNotification } from 'shared/lib/helpers/notification';
import { ElPerPage } from 'shared/ui/Pagination/Pagination';

import { Document } from '../types/Document';

export interface ParamsDocument {
	templateId: string;
	page: number;
	size: ElPerPage;
}

export interface Documents extends PageAble { //TODO
	content: Document[];
}

export const fetchDocuments = createAsyncThunk<
Documents,
ParamsDocument,
ThunkConfig<ParamsDocument>
>(
	'document/fetchDocuments',
	async (params, thunkApi) => {
		const { extra, rejectWithValue } = thunkApi;

		try {
			const response = await extra.api.get<Documents>(
				'/request', {
					params: {
						...params,
						page: params.page - 1, // TODO fix after backend fix
					},
				},
			);

			if (!response.data) {
				throw new Error();
			}

			return response.data;
		} catch (e) {
			showErrorNotification(e);

			return rejectWithValue(e.message);
		}
	},
);

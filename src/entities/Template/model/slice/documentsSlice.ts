import { createEntityAdapter, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

import { fetchDocuments, Documents } from '../services/fetchDocuments';
import { Document } from '../types/Document';
import { DocumentsSchema } from '../types/DocumentsSchema';

const initial: DocumentsSchema = {
  isLoading: false,
  error: undefined,
  ids: [],
  entities: {},
  pageable: {
    pageable: {
      pageNumber: 0,
      pageSize: 0,
      sort: {
        empty: false,
        unsorted: false,
        sorted: false,
      },
      offset: 0,
      paged: false,
      unpaged: false,
    },
    totalPages: 0,
    totalElements: 0,
    last: false,
    size: 0,
    number: 0,
    sort: {
      empty: false,
      unsorted: false,
      sorted: false,
    },
    numberOfElements: 0,
    first: false,
    empty: false,
  },
};

const DocumentsAdapter = createEntityAdapter<Document>({
  selectId: document => document.id,
});

const initialState = DocumentsAdapter.getInitialState<DocumentsSchema>(initial);

export const getDocuments = DocumentsAdapter.getSelectors<StateSchema>(
  (state: StateSchema) => state.documents || DocumentsAdapter.getInitialState(),
);

const DocumentsSlice = createSlice({
  name: 'documents',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchDocuments.pending, state => {
        state.error = undefined;
        state.isLoading = true;
      })
      .addCase(fetchDocuments.fulfilled, (state, action: PayloadAction<Documents>) => {
        state.isLoading = false;
        state.pageable = action.payload;
        DocumentsAdapter.setAll(state, action.payload.content);
      })
      .addCase(fetchDocuments.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Ошибка загрузки документов';
        DocumentsAdapter.setAll(state, []);
      });
  },
});

export const { reducer: DocumentsReducer } = DocumentsSlice;

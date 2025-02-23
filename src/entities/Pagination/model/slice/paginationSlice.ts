import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { Templates, fetchTemplates } from 'entities/Template/model/services/fetchTemplates';
import { Documents, fetchDocuments } from 'entities/Template/model/services/fetchDocuments';

import { PageAble } from '../types/PageAble';

export interface PageAbleSchema {
  data: PageAble | null;
}

const initialState: PageAbleSchema = {
  data: null,
};

export const paginationSlice = createSlice({
  name: 'pagination',
  initialState,
  reducers: {
    reset(state) {
      state.data = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTemplates.pending, state => {
        state.data = null;
      })
      .addCase(fetchTemplates.fulfilled, (state, action: PayloadAction<Templates>) => {
        state.data = action.payload;
      })
      .addCase(fetchTemplates.rejected, state => {
        state.data = null;
      })
      .addCase(fetchDocuments.pending, state => {
        state.data = null;
      })
      .addCase(fetchDocuments.fulfilled, (state, action: PayloadAction<Documents>) => {
        state.data = action.payload;
      })
      .addCase(fetchDocuments.rejected, state => {
        state.data = null;
      });
  },
});

export const { actions: paginationActions } = paginationSlice;
export const { reducer: paginationReducer } = paginationSlice;

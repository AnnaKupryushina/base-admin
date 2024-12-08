import { createEntityAdapter, createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TemplatesTitleSchema } from '../types/TemplateSchema';
import { TemplateTitle } from '../types/Template';
import { fetchTemplatesTitles } from '../services/fetchTemplateTitles';
import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

const templatesAdapter = createEntityAdapter<TemplateTitle>({
	selectId: (template) => template.id,
});


const initialState = templatesAdapter.getInitialState<TemplatesTitleSchema>({
	data: [],
	isLoading: false,
	error: undefined,
	ids: [],
	entities: {},
});

export const getTemplates = templatesAdapter.getSelectors<StateSchema>(
	(state: StateSchema) => {
	  console.log('State in getTemplates selector:', state.templatesSelect);
	  return state.templatesSelect ?? templatesAdapter.getInitialState();
	}
  );

  export const getTemplatesSelect = createSelector(
	getTemplates.selectAll,
	(state) => state.map((template: TemplateTitle) => ({ value: template.id, label: template.title })),
  );
export const templateTitleSlice = createSlice({
	name: 'templateTitle',
	initialState,
	reducers: {
		reset(state) {
			state.data = [];
			templatesAdapter.removeAll(state); 
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchTemplatesTitles.pending, (state) => {
				state.error = undefined;
				state.isLoading = true;
				templatesAdapter.removeAll(state);
			})
			.addCase(fetchTemplatesTitles.fulfilled, (state, action: PayloadAction<TemplateTitle[]>) => {
				console.log('Fetched templates in reducer:', action.payload); 
				templatesAdapter.setAll(state, action.payload); 
				
			  })
			.addCase(fetchTemplatesTitles.rejected, (state, action) => {
				state.isLoading = false;
				state.error = action.payload;
				templatesAdapter.setAll(state, []);
			});
	},
});

export const { actions: templateTitleActions } = templateTitleSlice;
export const { reducer: templateTitleReducer } = templateTitleSlice;

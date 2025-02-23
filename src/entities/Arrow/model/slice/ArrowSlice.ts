import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Arrows {
  startElement: string | null;
  arrows: { start: string; end: string }[];
  addingArrow: { start: string } | null;
}

export const initialState: Arrows = {
  startElement: null,
  arrows: [],
  addingArrow: null,
};

export const arrowsSlice = createSlice({
  name: 'arrows',
  initialState,
  reducers: {
    addArrow(state, action: PayloadAction<{ parentId: string; number: string }>) {
      const newArrows = [...state.arrows];
      const fullId = action.payload.parentId + action.payload.number;

      if (state.startElement) {
        newArrows[newArrows.length] = { start: state.startElement, end: fullId };
        state.startElement = null;
        state.arrows = newArrows;
      } else {
        state.startElement = fullId;
      }
    },
    removeArrow(state, action: PayloadAction<{ id: string }>) {
      const newArrows = [...state.arrows];
      const id = action.payload.id;

      const arrows = newArrows.filter(arrow => {
        return !arrow.start.includes(id) && !arrow.end.includes(id);
      });

      state.arrows = arrows;
    },
  },
});

export const { actions: arrowsActions } = arrowsSlice;
export const { reducer: arrowsReducer } = arrowsSlice;

import { createContext } from 'react';

export const EditingContext = createContext({ isEditing: true, index: 0, setOrder: null });

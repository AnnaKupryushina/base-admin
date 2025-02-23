import { createContext } from 'react';

import { Status, TemplateView } from '../../../model/types/Status';

export const EditingContext = createContext({
  status: Status.Editing,
  index: 0,
  setOrder: null,
  type: TemplateView.Template,
});

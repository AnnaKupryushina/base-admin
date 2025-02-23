import { Block, Template } from './Template';

export interface FormData extends Template {
  values?: {
    fields: Record<string, Block>;
  };
}

import { TemplateType } from './Template';

export interface TemplateSchema {
    isLoading: boolean;
    error?: string;
    data: TemplateType;
}

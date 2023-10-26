import { Template } from './Template';

export interface TemplateSchema {
    isLoading: boolean;
    error?: string;
    data: Template;
}

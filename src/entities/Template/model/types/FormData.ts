import { Block } from './Template';

export interface FormData {
	title: string;
	order: string[];
	fields: Record<string, Block>
}

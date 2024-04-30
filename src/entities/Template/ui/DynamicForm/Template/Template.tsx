import { FormProvider, UseFormReturn } from 'react-hook-form';

import { BlockPath, FormInput } from 'shared/ui/Form';

import { FieldsGroup } from './FieldsGroup';
import { FormData } from '../../../model/types/FormData';
import { Template as TemplateI } from '../../../model/types/Template';

import cls from './Template.module.scss';

interface TemplateProps {
	methods: UseFormReturn<FormData>;
	initialValues: TemplateI
}

export const Template = ({ methods, initialValues, onAddElement }: TemplateProps & { onAddElement: () => void }) => {
	return (
		<FormProvider {...methods}>
			<div className={cls.container}>
				<FormInput
					className={cls.title}
					label='Введите название шаблона'
					name={BlockPath.Title}
				/>
				<FieldsGroup
					className={cls.fieldsGroup}
					initialValues={initialValues}
					onAddElement={onAddElement}
				/>
			</div>
		</FormProvider>
	);
};

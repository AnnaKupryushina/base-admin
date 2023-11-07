import { FormProvider, UseFormReturn, FieldValues } from 'react-hook-form';

import { FormInput } from 'shared/ui/Form';

import { FieldsGroup } from './FieldsGroup';

import cls from './Template.module.scss';

//{ title: string, values: FieldValues, order: string[] }

export const Template = ({ methods }: { methods: UseFormReturn<FieldValues> }) => {
	return (
		<FormProvider {...methods}>
			<div className={cls.container}>
				<FormInput
					className={cls.title}
					label={'Введите название шаблона'}
					name={'title'}
				/>
				<FieldsGroup className={cls.fieldsGroup} />
			</div>
		</FormProvider>
	);
};

import { FormProvider, UseFormReturn, FieldValues } from 'react-hook-form';

import { FieldsGroup } from './FieldsGroup';

import cls from './Template.module.scss';

export const Template = ({ methods }: { methods: UseFormReturn<FieldValues> }) => {
	return (
		<FormProvider {...methods}>
			<FieldsGroup className={cls.fieldsGroup} />
		</FormProvider>
	);
};

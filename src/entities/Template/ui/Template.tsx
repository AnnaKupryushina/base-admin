import { FormProvider, UseFormProps, UseFormReturn, FieldValues } from 'react-hook-form';

import { FieldsGroup } from './FieldsGroup';

import cls from './Template.module.scss';

export const FORM_CONFIG: {
	mode: UseFormProps['mode'];
	shouldUnregister: UseFormProps['shouldUnregister'];
} = {
	mode: 'onBlur',
	shouldUnregister: true,
};

export const Template = ({ methods }: {methods: UseFormReturn<FieldValues> }) => {
	return (
		<FormProvider {...methods}>
			<div>
				<FieldsGroup className={cls.fieldsGroup} />
			</div>
		</FormProvider>
	);
};

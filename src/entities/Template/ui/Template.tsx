import { FormProvider, UseFormReturn } from 'react-hook-form';

import { FormInput } from 'shared/ui/Form';

import { FieldsGroup } from './FieldsGroup';
import { FormData } from '../model/types/FormData';

import cls from './Template.module.scss';

export const Template = ({ methods }: { methods: UseFormReturn<FormData> }) => {
	return (
		<FormProvider {...methods}>
			<div className={cls.container}>
				<FormInput
					className={cls.title}
					label={'Введите название шаблона'}
					name={'title'}
					//validation={{ required: true,  }}
				/>
				<FieldsGroup className={cls.fieldsGroup} />
			</div>
		</FormProvider>
	);
};

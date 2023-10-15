import { useForm, FormProvider, UseFormProps } from 'react-hook-form';
//import { yupResolver } from '@hookform/resolvers/yup';

import { FieldsGroup } from './FieldsGroup';
//import { validationSchema } from './FieldsGroup/validationSchema';
import { Button, ButtonVariant } from 'shared/ui/Button/Button';

import cls from './Template.module.scss';

export const FORM_CONFIG: {
	mode: UseFormProps['mode'];
	shouldUnregister: UseFormProps['shouldUnregister'];
} = {
	mode: 'onBlur',
	shouldUnregister: true,
};

export const Template = () => {
	const onSubmit= (data: object) => {
		console.log(data);
	};

	const methods = useForm({
		...FORM_CONFIG,
		//resolver: yupResolver(validationSchema),
	});

	const { reset, handleSubmit } = methods;

	return (
		<FormProvider {...methods}>
			<div>
				<FieldsGroup className={cls.fieldsGroup} />
				<Button
					variant={ButtonVariant.Outlined}
					onClick={handleSubmit(onSubmit)}
				>
					Submit
				</Button>
			</div>
		</FormProvider>
	);
};

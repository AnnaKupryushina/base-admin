import { useEffect, useState } from 'react';
import { UseFormProps, useForm, Resolver } from 'react-hook-form';
import { useSelector } from 'react-redux';

import { Button, ButtonVariant } from 'shared/ui/Button/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import { Template, FormData, validationSchema, fetchTemplate, useYupValidationResolver, getTemplate } from 'entities/Template';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';

import cls from '../BusinessProcessModal.module.scss';
import { Status, TemplateView } from 'entities/Template/model/types/Status';
import { Implementation } from 'entities/Template/ui/DynamicForm/Implementation/Implementation';

export const FORM_CONFIG: {
	mode: UseFormProps['mode'];
	reValidateMode: UseFormProps['reValidateMode'];
	shouldUnregister: UseFormProps['shouldUnregister'];
} = {
	mode: 'all',
	reValidateMode: 'onChange',
	shouldUnregister: true,
};

interface TemplateModalProps {
	isOpen: boolean;
	templateId: string | null;
	onClose: () => void;
}

export const TemplateModal = ({
	isOpen,
	templateId,
	onClose,
}: TemplateModalProps) => {
	const dispatch = useAppDispatch();

	const defaultValues = useSelector(getTemplate);

	//console.log(defaultValues);

	const methods = useForm<FormData>({
		...FORM_CONFIG,
		resolver: useYupValidationResolver(validationSchema) as unknown as Resolver<FormData, object>, //TODO fix this type
		defaultValues,
	});

	const { reset, handleSubmit } = methods;

	const onSubmit = async (data: FormData) => {
		//console.log(data);
		//dispatch(createTemplate(data));
	};

	useEffect(() => {
		templateId && dispatch(fetchTemplate(templateId));
	}, [dispatch, templateId]);


	const handleAddDocument = () => {
		//

		onClose();
	};

	return (
		<Modal isOpen={isOpen}>
			<Implementation
				methods={methods}
			/>
			<div className={cls.buttonsContainer}>
				<Button variant={ButtonVariant.Outlined} onClick={onClose}>
					Cancel
				</Button>
				<Button
					//disabled={}
					variant={ButtonVariant.Contained}
					onClick={handleAddDocument}
				>
					Add Document
				</Button>
			</div>
		</Modal>
	);
};

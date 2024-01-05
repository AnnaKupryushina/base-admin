import { useEffect } from 'react';
import { UseFormProps, useForm, Resolver } from 'react-hook-form';
import { useSelector } from 'react-redux';

import { Button, ButtonVariant } from 'shared/ui/Button/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { FormData, validationSchema, fetchTemplate, useYupValidationResolver, getTemplate, Implementation } from 'entities/Template';

import cls from '../BusinessProcessModal/BusinessProcessModal.module.scss';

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

	const methods = useForm<FormData>({
		...FORM_CONFIG,
		resolver: useYupValidationResolver(validationSchema) as unknown as Resolver<FormData, object>, //TODO fix this type
		defaultValues,
	});

	const { reset, handleSubmit } = methods;

	const onSubmit = async (data: FormData) => {
		//dispatch(createDocument(data));
	};

	useEffect(() => {
		templateId && dispatch(fetchTemplate(templateId));
	}, [dispatch, templateId]);

	const createDocument = () => {
		handleSubmit(onSubmit);
		onClose();
	};

	return (
		<Modal isOpen={isOpen}>
			<Implementation
				methods={methods}
			/>
			<div className={cls.buttonsContainer}>
				<Button
					variant={ButtonVariant.Outlined}
					onClick={onClose}
				>
					Cancel
				</Button>
				<Button
					variant={ButtonVariant.Contained}
					onClick={createDocument}
				>
					Add Document
				</Button>
			</div>
		</Modal>
	);
};

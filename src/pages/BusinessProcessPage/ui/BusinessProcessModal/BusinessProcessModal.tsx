import { useState } from 'react';

import { Button, ButtonVariant } from 'shared/ui/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import { SelectTemplate } from 'entities/Template';

import cls from './BusinessProcessModal.module.scss';

interface BusinessProcessModalProps {
	isOpen: boolean;
	onClose: () => void;
	setOpenTemplate: () => void;
	setTemplateId: React.Dispatch<React.SetStateAction<string>>;
	type: number;
}

export const BusinessProcessModal = ({
	isOpen,
	onClose,
	setOpenTemplate,
	setTemplateId,
	type,
}: BusinessProcessModalProps) => {
	const [id, setId] = useState('');

	const onCancel = () => {
		setId('');
		onClose();
	};

	const handleAddDocument = () => {
		setOpenTemplate();
		onCancel();
	};

	console.log(isOpen);

	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<SelectTemplate
				className={cls.select}
				value={id}
				setValue={(value: string) => {
					setId(value);
					setTemplateId(value);
				}}
				type={type}
			/>
			<div className={cls.buttonsContainer}>
				<Button variant={ButtonVariant.Outlined} onClick={onCancel}>
					Закрыть
				</Button>
				<Button
					disabled={!id}
					variant={ButtonVariant.Contained}
					onClick={handleAddDocument}
				>
					Создать документ
				</Button>
			</div>
		</Modal>
	);
};

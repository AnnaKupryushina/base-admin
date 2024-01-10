import { Button, ButtonVariant } from 'shared/ui/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import { SelectTemplate } from 'entities/Template';

import cls from './BusinessProcessModal.module.scss';

interface BusinessProcessModalProps {
	isOpen: boolean;
	onClose: () => void;
	setOpenTemplate: () => void;
	setTemplateId: React.Dispatch<React.SetStateAction<string>>;
	templateId: string;
	type: number;
}

export const BusinessProcessModal = ({
	isOpen,
	onClose,
	setOpenTemplate,
	setTemplateId,
	templateId,
	type,
}: BusinessProcessModalProps) => {
	const handleAddDocument = () => {
		setOpenTemplate();
		onClose();
	};

	return (
		<Modal isOpen={isOpen}>
			<SelectTemplate
				className={cls.select}
				value={templateId}
				setValue={setTemplateId}
				type={type}
			/>
			<div className={cls.buttonsContainer}>
				<Button variant={ButtonVariant.Outlined} onClick={onClose}>
					Закрыть
				</Button>
				<Button
					disabled={!templateId}
					variant={ButtonVariant.Contained}
					onClick={handleAddDocument}
				>
					Создать документ
				</Button>
			</div>
		</Modal>
	);
};

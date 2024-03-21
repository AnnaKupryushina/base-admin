import { Button, ButtonVariant } from 'shared/ui/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import { Implementation, useDocument } from 'entities/Template';

import cls from './TemplateModal.module.scss';

interface TemplateModalProps {
	isOpen: boolean;
	templateId: string | null; //
	onClose: () => void;
}

export const TemplateModal = ({
	isOpen,
	templateId,
	onClose,
}: TemplateModalProps) => {
	const { methods, saveInfo, initialValues } = useDocument({ templateId, afterSubmit: onClose });

	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<Implementation
				methods={methods}
				initialValues={initialValues}
			/>
			<div className={cls.buttonsContainer}>
				<Button
					variant={ButtonVariant.Outlined}
					onClick={onClose}
				>
					Закрыть
				</Button>
				<Button
					variant={ButtonVariant.Contained}
					onClick={saveInfo}
				>
					Создать документ
				</Button>
			</div>
		</Modal>
	);
};

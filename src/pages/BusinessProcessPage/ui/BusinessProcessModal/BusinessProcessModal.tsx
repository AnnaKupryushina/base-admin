import { useState } from 'react';

import { Button, ButtonVariant } from 'shared/ui/Button/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import { Select } from 'shared/ui/Select/ControllesSelect';
import { SelectItem } from 'shared/ui/Select/type';
import { SelectTemplate } from 'entities/Template/ui/SelectTemplate/SelectTemplate';

import { BusinessProcess } from '../../model/types/BusinessProcess';

import cls from './BusinessProcessModal.module.scss';

interface BusinessProcessModalProps {
	isOpen: boolean;
	dropdownOptions: SelectItem<BusinessProcess>[];
	onClose: () => void;
	setOpenTemplate: () => void;
	setTemplateId: React.Dispatch<React.SetStateAction<string>>;
	templateId: string;
}

export const BusinessProcessModal = ({
	isOpen,
	dropdownOptions,
	onClose,
	setOpenTemplate,
	setTemplateId,
	templateId,
}: BusinessProcessModalProps) => {
	const [selectedValue, setSelectedValue] = useState<BusinessProcess | null>(null);

	const handleAddDocument = () => {
		setOpenTemplate();
		onClose();
	};

	return (
		<Modal isOpen={isOpen}>
			<Select<BusinessProcess>
				className={cls.select}
				label='Выберите тип'
				options={[{ value: null, label: '' }, ...dropdownOptions]}
				onChange={setSelectedValue}
				value={selectedValue}
			/>
			{selectedValue && (
				<SelectTemplate
					className={cls.select}
					value={templateId}
					setValue={setTemplateId}
				/>
			)}
			<div className={cls.buttonsContainer}>
				<Button variant={ButtonVariant.Outlined} onClick={onClose}>
					Cancel
				</Button>
				<Button
					disabled={!templateId}
					variant={ButtonVariant.Contained}
					onClick={handleAddDocument}
				>
					Add Document
				</Button>
			</div>
		</Modal>
	);
};

import { useState } from 'react';

import { Button, ButtonVariant } from 'shared/ui/Button/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import { Select } from 'shared/ui/Select/ControllesSelect';
import { SelectItem } from 'shared/ui/Select/type';
import { BusinessProcess } from 'pages/BusinessProcessPage/BusinessProcessPage/BusinessProcessPage'; //import from pages
import { SelectTemplate } from 'entities/Template/ui/SelectTemplate/SelectTemplate';

import cls from './BusinessProcessModal.module.scss';

interface BusinessProcessModalProps {
	isOpen: boolean;
	dropdownOptions: SelectItem<BusinessProcess>[];
	onAddDocument: (selectedValue: BusinessProcess, selectedTemplate: string) => void;
	onClose: () => void;
}

export const BusinessProcessModal = ({
	isOpen,
	dropdownOptions,
	onClose,
	onAddDocument,
}: BusinessProcessModalProps) => {
	const [selectedValue, setSelectedValue] = useState<BusinessProcess | null>(null);
	const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);

	const handleAddDocument = () => {
		console.log('new template appears');
		onClose();
	};

	return (
		<Modal isOpen={isOpen}>
			<Select<BusinessProcess>
				className={cls.select}
				label='Select a value'
				options={[{ value: null, label: '' }, ...dropdownOptions]}
				onChange={setSelectedValue}
				value={selectedValue}
			/>
			{selectedValue && (
				<SelectTemplate
					className={cls.select}
					value={selectedTemplate}
					setValue={setSelectedTemplate}
				/>
			)}
			<div className={cls.buttonsContainer}>
				<Button variant={ButtonVariant.Outlined} onClick={onClose}>
					Cancel
				</Button>
				<Button
					disabled={!selectedTemplate}
					variant={ButtonVariant.Contained}
					onClick={handleAddDocument}
				>
					Add Document
				</Button>
			</div>
		</Modal>
	);
};

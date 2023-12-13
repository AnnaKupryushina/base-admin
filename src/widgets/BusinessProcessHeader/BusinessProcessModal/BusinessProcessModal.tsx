import { useState, useEffect } from 'react';

import { Button, ButtonVariant } from 'shared/ui/Button/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import { Select } from 'shared/ui/Select/ControllesSelect';
import { SelectItem } from 'shared/ui/Select/type';
import { BusinessProcess } from 'pages/BusinessProcessPage/BusinessProcessPage/BusinessProcessPage'; //import from pages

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
	const [templateOptions, setTemplateOptions] = useState<SelectItem<number>[]>([]);

	const handleAddDocument = () => {
		console.log('new template appears');
		onClose();
	};

	console.log(templateOptions);

	useEffect(() => {
		//there will be req to back
		const fetchTemplates = async () => {
			await new Promise((resolve) => setTimeout(resolve, 1000));
			const templatesFromBackend = [
				{ value: 1, label: 'Template 1' },
				{ value: 2, label: 'Template 2' },
				{ value: 3, label: 'Template 3' },
			];
			setTemplateOptions(templatesFromBackend);
		};

		if (selectedValue) {
			fetchTemplates();
		}
	}, [selectedValue]);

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
				<Select<number>
					className={cls.select}
					label='Select a template'
					options={[
						{ value: 0, label: '' },
						...templateOptions,
					]}
					onChange={setSelectedTemplate}
					value={selectedTemplate}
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

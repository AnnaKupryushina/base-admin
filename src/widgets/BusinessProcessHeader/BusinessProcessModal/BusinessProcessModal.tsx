import { useState, useEffect } from 'react';

import { Button, ButtonVariant } from 'shared/ui/Button/Button';
import { BusinessProcess } from '../../../pages/BusinessProcessPage/BusinessProcessPage/BusinessProcessPage';
import { Modal } from 'shared/ui/Modal/Modal';
import { Select } from 'shared/ui/Select/ControllesSelect';


import cls from './BusinessProcessModal.module.scss';


interface BusinessProcessModalProps {
  isOpen: boolean;
  dropdownOptions: any[];
  onAddDocument: (selectedValue: BusinessProcess, selectedTemplate: any) => void;
  onClose: () => void;
}

const BusinessProcessModal = ({
	isOpen,
	dropdownOptions,
	onClose,
	onAddDocument,
}: BusinessProcessModalProps) => {
	const [selectedValue, setSelectedValue] = useState<string>('');
	const [selectedTemplate, setSelectedTemplate] = useState<string>('');
	const [templateOptions, setTemplateOptions] = useState<any[]>([]);

	const handleAddDocument = () => {
		console.log('new template appears');
		onClose();
	};

	useEffect(() => {
		//there will be req to back
		const fetchTemplates = async () => {
			await new Promise((resolve) => setTimeout(resolve, 1000));
			const templatesFromBackend = [
				{ value: 'template1', displayName: 'Template 1' },
				{ value: 'template2', displayName: 'Template 2' },
				{ value: 'template3', displayName: 'Template 3' },
			];
			setTemplateOptions(templatesFromBackend);
		};

		if (selectedValue) {
			fetchTemplates();
		}
	}, [selectedValue]);

	return (
		<Modal isOpen={isOpen}>
			<Select
				className={cls.select}
				label='Select a value'
				options={[{ value: '', displayName: '' }, ...dropdownOptions]}
				onChange={setSelectedValue}
				value={selectedValue}
			/>
			{selectedValue && (
				<Select
					className={cls.select}
					label='Select a template'
					options={[
						{ value: '', displayName: '' },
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

export default BusinessProcessModal;

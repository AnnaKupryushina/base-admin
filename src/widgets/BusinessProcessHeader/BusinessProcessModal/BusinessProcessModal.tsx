import { useState, useEffect } from 'react';

import { Button, ButtonTheme } from 'shared/ui/Button/Button';
import { BusinessProcess, BusinessProcessOptionsItem } from '../../../pages/BusinessProcessPage/BusinessProcessPage/BusinessProcessPage';
import { Modal } from 'shared/ui/Modal/Modal';
import { Select } from 'shared/ui/Select/Select';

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


	const handleCancel = () => {
		onClose();
	};

	const handleAddDocument = () => {
		console.log('new template appears');
		onClose();
	};

	// const mapStringToEnum = (stringValue: string): BusinessProcess => {
	// 	switch (stringValue) {
	// 	case 'Служебная записка':
	// 		return BusinessProcess.ServiceNote;
	// 	case 'Заявка на приобретение':
	// 		return BusinessProcess.AcquisitionRequest;
	// 	case 'Послание':
	// 		return BusinessProcess.Message;
	// 	case 'Задача':
	// 		return BusinessProcess.Task;
	// 	default:
	// 		return BusinessProcess.ServiceNote;
	// 	}
	// };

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
				<Button theme={ButtonTheme.Outlined} onClick={handleCancel}>
              Cancel
				</Button>
				<Button
					disabled={!selectedTemplate}
					theme={ButtonTheme.Contained}
					onClick={handleAddDocument}
				>
              Add Document
				</Button>
			</div>
		</Modal>
	);
};

export default BusinessProcessModal;

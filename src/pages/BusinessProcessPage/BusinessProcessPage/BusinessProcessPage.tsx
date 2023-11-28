import BusinessProcessesIcon from 'shared/assets/icons/businessProcesses.svg';
import CommunicationsIcon from 'shared/assets/icons/communications.svg';

import BusinessProcessContent from '../BusinessProcessContent/BusinessProcessContent';
import CommunicationsContent from '../CommunicationsContent/CommunicationsContent';
import { TabsContainer } from 'shared/ui/Tabs/TabsContainer/TabsContainer';


export enum BusinessProcess {
	ServiceNote = 1,
	AcquisitionRequest = 2,
	Message = 3,
	Task = 4
  }

export const businessProcessOptions = [
	{ value: BusinessProcess.ServiceNote, label: 'Служебная записка' },
	{ value: BusinessProcess.AcquisitionRequest, label: 'Заявка на приобретение' },
	{ value: BusinessProcess.Message, label: 'Послание' },
	{ value: BusinessProcess.Task, label: 'Задача' },
];

const tabs = [
	{
		title: 'Бизнес-процессы',
		icon: BusinessProcessesIcon,
		content: BusinessProcessContent,
		buttonText: 'Добавить Бизнес-процесс',
		dropdownChoices: businessProcessOptions,
	},
	{ 
		title: 'Коммуникации', 
		icon: CommunicationsIcon, 
		content: CommunicationsContent, 
		buttonText: 'Добавить Коммуникацию',
		dropdownChoices: businessProcessOptions,
	}
];

export const BusinessProcessPage = () => {
	return (
		<TabsContainer tabs={tabs} />
	);
};

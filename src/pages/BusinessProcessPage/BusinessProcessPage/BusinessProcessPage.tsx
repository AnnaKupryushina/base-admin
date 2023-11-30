import BusinessProcessesIcon from 'shared/assets/icons/businessProcesses.svg';
import CommunicationsIcon from 'shared/assets/icons/communications.svg';

import BusinessProcessContent from '../BusinessProcessContent/BusinessProcessContent';
import CommunicationsContent from '../CommunicationsContent/CommunicationsContent';
import { TabsContainer } from 'widgets/BusinessProcessHeader/TabsContainer/TabsContainer';


export enum BusinessProcess {
	ServiceNote ,
	AcquisitionRequest,
	Message,
	Task,
  }
export interface BusinessProcessOptionsItem {   
	displayName: BusinessProcess;
    value: string;
 }

export const businessProcessOptions: BusinessProcessOptionsItem[] = [
	{ displayName: BusinessProcess.ServiceNote, value: 'Служебная записка' },
	{ displayName: BusinessProcess.AcquisitionRequest, value: 'Заявка на приобретение' },
	{ displayName: BusinessProcess.Message, value: 'Послание' },
	{ displayName: BusinessProcess.Task, value: 'Задача' },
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

import BusinessProcessesIcon from 'shared/assets/icons/businessProcesses.svg';
import CommunicationsIcon from 'shared/assets/icons/communications.svg';
import { TabsContainer } from 'shared/ui/Tabs/TabsContainer/TabsContainer';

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
	tab: string;
 }

export const businessProcessOptions: BusinessProcessOptionsItem[] = [
	{ displayName: BusinessProcess.ServiceNote, value: 'Служебная записка', tab: 'businessProcess' },
	{ displayName: BusinessProcess.AcquisitionRequest, value: 'Заявка на приобретение', tab: 'businessProcess' },
	{ displayName: BusinessProcess.Message, value: 'Послание', tab: 'businessProcess' },
	{ displayName: BusinessProcess.Task, value: 'Задача', tab: 'communications' },
];

const tabs = [
	{
		title: 'Бизнес-процессы',
		icon: BusinessProcessesIcon,
		content: BusinessProcessContent,
		buttonText: 'Добавить Бизнес-процесс',
		dropdownChoices: businessProcessOptions,
		tabType: 'businessProcess',
	},
	{
		title: 'Коммуникации',
		icon: CommunicationsIcon,
		content: CommunicationsContent,
		buttonText: 'Добавить Коммуникацию',
		dropdownChoices: businessProcessOptions,
		tabType: 'communications',
	}
];

export const BusinessProcessPage = () => {
	return (
		<TabsContainer tabs={tabs} />
	);
};

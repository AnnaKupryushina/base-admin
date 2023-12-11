import BusinessProcessesIcon from 'shared/assets/icons/businessProcesses.svg';
import CommunicationsIcon from 'shared/assets/icons/communications.svg';

import BusinessProcessContent from '../BusinessProcessContent/BusinessProcessContent';
import CommunicationsContent from '../CommunicationsContent/CommunicationsContent';
import { SelectItem } from 'shared/ui/Select/type';
import { TabsContainer } from 'widgets/BusinessProcessHeader/TabsContainer/TabsContainer';

export enum BusinessProcess {
	ServiceNote ,
	AcquisitionRequest,
	Message,
	Task,
  }

export const businessProcessOptions: SelectItem[] = [
	{ value: BusinessProcess.ServiceNote, label: 'Служебная записка'},
	{ value: BusinessProcess.AcquisitionRequest, label: 'Заявка на приобретение'},
	{ value: BusinessProcess.Message, label: 'Послание'},
];

export const communicationProcessOptions: SelectItem[] = [
	{ value: BusinessProcess.Task, label: 'Задача'},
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
		dropdownChoices: communicationProcessOptions,
	}
];

export const BusinessProcessPage = () => {
	return (
		<TabsContainer tabs={tabs} />
	);
};

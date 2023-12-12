import BusinessProcessesIcon from 'shared/assets/icons/businessProcesses.svg';
import CommunicationsIcon from 'shared/assets/icons/communications.svg';
import { TabsContainer } from 'widgets/BusinessProcessHeader/TabsContainer/TabsContainer';

import BusinessProcessContent from '../BusinessProcessContent/BusinessProcessContent';
import CommunicationsContent from '../CommunicationsContent/CommunicationsContent';

export enum BusinessProcess {
	ServiceNote,
	AcquisitionRequest,
	Message,
	Task,
}

export const businessProcessOptions = [
	{ value: BusinessProcess.ServiceNote, label: 'Служебная записка'},
	{ value: BusinessProcess.AcquisitionRequest, label: 'Заявка на приобретение'},
	{ value: BusinessProcess.Message, label: 'Послание'},
];

export const communicationProcessOptions = [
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

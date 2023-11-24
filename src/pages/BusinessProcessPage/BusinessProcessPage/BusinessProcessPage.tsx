import BusinessProcessesIcon from 'shared/assets/icons/businessProcesses.svg';
import CommunicationsIcon from 'shared/assets/icons/communications.svg';

import BusinessProcessContent from '../BusinessProcessContent/BusinessProcessContent';
import CommunicationsContent from '../CommunicationsContent/CommunicationsContent';
import { TabsContainer } from 'shared/ui/Tabs/TabsContainer/TabsContainer';

const tabs = [
	{
		title: 'Бизнес-процессы',
		icon: BusinessProcessesIcon,
		content: BusinessProcessContent,
		buttonText: 'Добавить Бизнес-процесс',
		dropdownChoices: ['Служебная записка', 'Заявка на приобретение', 'Послание'],
	},
	{ 
		title: 'Коммуникации', 
		icon: CommunicationsIcon, 
		content: CommunicationsContent, 
		buttonText: 'Добавить Коммуникацию',
		dropdownChoices: ['Задача'],
	}
];

export const BusinessProcessPage = () => {
	return (
		<TabsContainer tabs={tabs} />
	);
};


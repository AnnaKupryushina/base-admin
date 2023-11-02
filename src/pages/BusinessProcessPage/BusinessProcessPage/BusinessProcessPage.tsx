import { useState } from 'react';
//сначала импортируем из библиотек

import { Button, ButtonSize, ButtonTheme } from 'shared/ui/Button/Button';
import Tabs, { Tab } from 'shared/ui/Tabs/Tabs';
import BusinessProcessesIcon from 'shared/assets/icons/businessProcesses.svg';
import CommunicationsIcon from 'shared/assets/icons/communications.svg';
//потом из shared, entities, featuresy, widgets абсолютные импорты

import BusinessProcessContent from '../BusinessProcessContent/BusinessProcessContent';
import CommunicationsContent from '../CommunicationsContent/CommunicationsContent';
//потом относительные импорты из папки, в которой находимся

import cls from './BusinessProcess.module.scss';
//в конце классы

const tabs = [
	{
		title: 'Бизнес-процессы',
		icon: BusinessProcessesIcon,
		content: CommunicationsContent,
		buttonText: 'Добавить Бизнес-процесс',
	},
	{ 
		title: 'Коммуникации', 
		icon: CommunicationsIcon, 
		content: BusinessProcessContent, 
		buttonText: 'Добавить Коммуникацию',
	}
];

export const BusinessProcessPage = () => {
	return (
		<TabsContainer tabs={tabs} />
	);
};

//этот компонент перенести в shared/tabs
export const TabsContainer = ({ tabs }: { tabs: Tab[] }) => {
	const [activeTab, setActive] = useState(tabs[0]);

	return (
		<>
			<div className={cls.heading}>
				<Tabs
					items={tabs}
					activeTabTitle={activeTab.title}
					onTabChange={setActive}
					tabsContainerClass={cls.tabsContainer}
				/>
				{activeTab.buttonText &&
					<Button className={cls.createButton} theme={ButtonTheme.Contained} size={ButtonSize.M}>
						{activeTab.buttonText}
					</Button>
				}
			</div>
			<activeTab.content />
		</>
	);
};

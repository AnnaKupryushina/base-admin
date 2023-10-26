import React, { ReactNode, useState, useEffect } from 'react';
import cn from 'classnames';

import cls from './BusinessProcess.module.scss';
import BusinessProcessContent from '../BusinessProcessContent/BusinessProcessContent';
import CommunicationsContent from '../CommunicationsContent/CommunicationsContent';

import { Button, ButtonSize, ButtonTheme } from 'shared/ui/Button/Button';

import BusinessProcessesIcon from '../../../shared/assets/icons/businessProcesses.svg';
import CommunicationsIcon from '../../../shared/assets/icons/communications.svg';

enum TabType {
  Communications = 'Коммуникации',
  BusinessProcesses = 'Бизнес-процессы',
}

const tabs = [
	{ tabType: TabType.BusinessProcesses, title: 'Бизнес-процессы', icon: <BusinessProcessesIcon /> },
	{ tabType: TabType.Communications, title: 'Коммуникации', icon: <CommunicationsIcon /> },
];

export const BusinessProcessPage = () => {
	// const [businessProcessData, setBusinessProcessData] = useState([]);
	const [activeTab, setActiveTab] = useState(TabType.BusinessProcesses);

	const handleTabChange = (tab: TabType) => {
		setActiveTab(tab);
	};

	// useEffect(() => {
	
	// 	fetch('')
	// 	 .then((response) => response.json())
	// 	  .then((data) => setBusinessProcessData(data))
	// 	  .catch((error) => console.error('Error fetching data:', error));
	//   }, []);

	
	const getTabContent = (activeTab: TabType): ReactNode => {
		switch (activeTab) {
		case TabType.Communications:
			return <CommunicationsContent />;
		case TabType.BusinessProcesses:
			return <BusinessProcessContent/>;
		default:
			return null;
		}
	};


	return (
		<div>
			<div className={cls.businessProcess}>
				<div className={cls.tabsContainer}>
					{tabs.map((tab) => (
						<div
							key={tab.tabType}
							className={cn(cls.tab, { [cls.activeTab]: activeTab === tab.tabType })}
							onClick={() => handleTabChange(tab.tabType)}
						>
							{tab.icon}
							{tab.title}
						</div>
					))}
				</div>
				<Button className={cls.createButton} theme={ButtonTheme.Contained} size={ButtonSize.M}>
					{activeTab === TabType.BusinessProcesses
						? 'Добавить Бизнес-процесс'
						: 'Добавить Коммуникацию'}
				</Button>			
			
			</div>
			<div className={cls.content}>
				{getTabContent(activeTab)}
			</div>
		</div>
	);
};




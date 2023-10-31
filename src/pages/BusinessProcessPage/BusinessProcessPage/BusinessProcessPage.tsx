import { ReactNode, useState } from 'react';

import cls from './BusinessProcess.module.scss';
import BusinessProcessContent from '../BusinessProcessContent/BusinessProcessContent';
import CommunicationsContent from '../CommunicationsContent/CommunicationsContent';

import { Button, ButtonSize, ButtonTheme } from 'shared/ui/Button/Button';
import Tabs from 'shared/ui/Tabs/Tabs'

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
	const [activeTab, setActiveTab] = useState(TabType.BusinessProcesses);

	const handleTabChange = (tab: TabType) => {
		setActiveTab(tab);
	};

	const getTabContent = (activeTab: TabType): ReactNode => {
		switch (activeTab) {
			case TabType.Communications:
				return <CommunicationsContent />;
			case TabType.BusinessProcesses:
				return <BusinessProcessContent />;
			default:
				return null;
		}
	};

	return (
		<div>
			<div className={cls.businessProcess}>
				<Tabs
					items={tabs}
					activeTab={activeTab}
					onTabChange={handleTabChange}
					tabsContainerClass={cls.tabsContainer}
					tabClass={cls.tab}
				/>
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




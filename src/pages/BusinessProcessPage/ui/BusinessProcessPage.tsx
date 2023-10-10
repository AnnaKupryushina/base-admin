import { ReactNode, useState } from 'react';
import cn from 'classnames';

import cls from './BusinessProcess.module.scss';
import { Button, ButtonSize,ButtonTheme } from 'shared/ui/Button/Button';
import { Content } from 'shared/ui/Content';

enum TabType {
  Communications = 'Коммуникации',
  BusinessProcesses = 'Бизнес-процессы',
}

const BusinessProcessesContent = () => (
	<Content>
		Содержимое вкладки Бизнес-процессы
	</Content>
);
  
const CommunicationsContent = () => (
	<Content>
		Содержимое вкладки Коммуникации
	</Content>
);

const getTabContent = (activeTab: TabType): ReactNode => {
	switch (activeTab) {
	case TabType.Communications:
		return <CommunicationsContent />;
	case TabType.BusinessProcesses:
		return <BusinessProcessesContent />;
	default:
		return null;
	}
};

export const BusinessProcessPage = () => {
	const [activeTab, setActiveTab] = useState(TabType.BusinessProcesses);

	const handleTabChange = (tab: TabType) => {
		setActiveTab(tab);
	};

	return (
		<div className={cls.businessProcess}>
			<div className={cls.tabsContainer}>
				<div
					className={cn(cls.tab, { [cls.activeTab]: activeTab === TabType.BusinessProcesses })}
					onClick={() => handleTabChange(TabType.BusinessProcesses)}
				>
          Бизнес-процессы
				</div>
				<div
					className={cn(cls.tab, { [cls.activeTab]: activeTab === TabType.Communications })}
					onClick={() => handleTabChange(TabType.Communications)}
				>
          Коммуникации
				</div>
			</div>

			<div className={cls.content}>
				{getTabContent(activeTab)}
			</div>
			<Button className={cls.createButton} theme={ButtonTheme.Contained} size={ButtonSize.M}>
        Добавить
			</Button>
		</div>
	);
};

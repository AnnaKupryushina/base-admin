import { useState } from 'react';

import { Button, ButtonSize, ButtonVariant } from 'shared/ui/Button/Button';

import Tabs, { Tab } from '../Tabs';

import cls from './TabsContainer.module.scss';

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
				<div className={cls.createButtonContainer}>
					<Button className={cls.createButton} variant={ButtonVariant.Contained} size={ButtonSize.M}>
						{activeTab.buttonText}
					</Button>
				</div>
				}
			</div>
			<activeTab.content />
		</>
	);
};
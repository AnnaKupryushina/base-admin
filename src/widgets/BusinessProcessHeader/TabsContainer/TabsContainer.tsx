import { useState } from 'react';

import { Button, ButtonVariant, ButtonSize } from 'shared/ui/Button/Button';
import Tabs, { Tab } from 'shared/ui/Tabs/Tabs';
import { useToggle } from 'shared/lib/hooks/useToggle';

import { BusinessProcessModal } from '../BusinessProcessModal/BusinessProcessModal';

import cls from './TabsContainer.module.scss';

export const TabsContainer = ({ tabs }: { tabs: Tab[] }) => {
	const [activeTab, setActive] = useState(tabs[0]);

	const [isChooseElTypeModalOpen, toggleChooseElTypeModal] = useToggle(false);

	return (
		<>
			<div className={cls.heading}>
				<Tabs
					items={tabs}
					activeTabTitle={activeTab.title}
					onTabChange={setActive}
					tabsContainerClass={cls.tabsContainer}
				/>
				{activeTab.buttonText && (
					<div className={cls.createButtonContainer}>
						<div className={cls.createButtonWrapper}>
							<Button
								className={cls.createButton}
								variant={ButtonVariant.Contained}
								size={ButtonSize.M}
								onClick={toggleChooseElTypeModal}
							>
								{activeTab.buttonText}
							</Button>
						</div>
					</div>
				)}
			</div>
			<activeTab.content />
			<BusinessProcessModal
				key={activeTab.title}
				isOpen={isChooseElTypeModalOpen}
				dropdownOptions={activeTab.dropdownChoices}
				onClose={toggleChooseElTypeModal}
			/>
		</>
	);
};

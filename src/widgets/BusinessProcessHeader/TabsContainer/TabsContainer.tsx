import { useState, useEffect } from 'react';

import { BusinessProcess } from 'pages/BusinessProcessPage/BusinessProcessPage/BusinessProcessPage';
import { Button, ButtonVariant, ButtonSize } from 'shared/ui/Button/Button';
import BusinessProcessModal from '../BusinessProcessModal/BusinessProcessModal';
import { SelectItem } from 'shared/ui/Select/type';
import Tabs, { Tab } from 'shared/ui/Tabs/Tabs';
import { useToggle } from 'shared/lib/hooks/useToggle';

import cls from './TabsContainer.module.scss';

export const TabsContainer = ({ tabs }: { tabs: Tab[] }) => {
	const [activeTab, setActive] = useState(tabs[0]);
	const [activeDropdownOptions, setActiveDropdownOptions] = useState<SelectItem[]>([]);

	const [isChooseElTypeModalOpen, toggleChooseElTypeModal] = useToggle(false);

	const handleAddDocument = (selectedValue: BusinessProcess, selectedTemplate: string) => {
		console.log('Adding document:', selectedValue, selectedTemplate);
	};

	useEffect(() => {
		setActiveDropdownOptions(activeTab.dropdownChoices);
	}, [activeTab]);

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
								onClick={() => {
									toggleChooseElTypeModal();
									setActiveDropdownOptions(activeTab.dropdownChoices);
								}}
							>
								{activeTab.buttonText}
							</Button>
						</div>
					</div>
				)}
			</div>
			<activeTab.content />
			<BusinessProcessModal
				isOpen={isChooseElTypeModalOpen}
				dropdownOptions={activeDropdownOptions}
				onClose={toggleChooseElTypeModal}
				onAddDocument={handleAddDocument}
			/>
		</>
	);
};

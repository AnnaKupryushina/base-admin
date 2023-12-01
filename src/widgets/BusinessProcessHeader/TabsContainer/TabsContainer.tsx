import { useState } from 'react';

import { useToggle } from '../../../shared/lib/hooks/useToggle';

import { Button, ButtonTheme, ButtonSize } from 'shared/ui/Button/Button';
import BusinessProcessModal from '../BusinessProcessModal/BusinessProcessModal';

import Tabs, { Tab } from '../../../shared/ui/Tabs/Tabs';

import cls from './TabsContainer.module.scss';
import { BusinessProcess, businessProcessOptions } from 'pages/BusinessProcessPage/BusinessProcessPage/BusinessProcessPage';


export const TabsContainer = ({ tabs }: { tabs: Tab[] }) => {
	const [activeTab, setActive] = useState(tabs[0]);

	const [isChooseElTypeModalOpen, toggleChooseElTypeModal] = useToggle(false);

	const handleButtonClick = () => {
		toggleChooseElTypeModal();
	};

	const handleAddDocument = (selectedValue: BusinessProcess, selectedTemplate: string) => {
		console.log('Adding document:', selectedValue, selectedTemplate);
	};

	const filteredOptions = businessProcessOptions.filter(option => option.tab === activeTab.tabType);
	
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
								theme={ButtonTheme.Contained}
								size={ButtonSize.M}
								onClick={handleButtonClick}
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
				dropdownOptions={filteredOptions} 
				onClose={handleButtonClick} 
				onAddDocument={handleAddDocument}
			/>
		</>
	);
};

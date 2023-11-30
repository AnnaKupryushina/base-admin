import { useState } from 'react';

import { Button, ButtonTheme, ButtonSize } from 'shared/ui/Button/Button';
import BusinessProcessModal from 'pages/BusinessProcessPage/BusinessProcessModal/BusinessProcessModal';
import { BusinessProcess, businessProcessOptions } from 'pages/BusinessProcessPage/BusinessProcessPage/BusinessProcessPage';
import Tabs, { Tab } from '../Tabs';

import cls from './TabsContainer.module.scss';



export const TabsContainer = ({ tabs }: { tabs: Tab[] }) => {
	const [activeTab, setActive] = useState(tabs[0]);
	const [isChooseElementTypeModalOpen, setChooseElementTypeModalOpen] = useState(false);

	const handleButtonClick = () => {
		setChooseElementTypeModalOpen(!isChooseElementTypeModalOpen);
	};

	const handleAddDocument = (selectedValue: BusinessProcess, selectedTemplate: string) => {
		console.log('Adding document:', selectedValue, selectedTemplate);
	};
	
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
				    isOpen={isChooseElementTypeModalOpen} 
				    dropdownOptions={businessProcessOptions} 
				    onClose={handleButtonClick} 
				    onAddDocument={handleAddDocument}
				/>

			
		</>
	);
};

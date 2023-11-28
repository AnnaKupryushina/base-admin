import { useState } from 'react';

import { Button, ButtonTheme, ButtonSize } from 'shared/ui/Button/Button';

import Tabs, { Tab } from '../Tabs';

import cls from './TabsContainer.module.scss';
import { ChooseElementTypeModal } from 'entities/Template/ui/FieldsGroup';



export const TabsContainer = ({ tabs }: { tabs: Tab[] }) => {
	const [activeTab, setActive] = useState(tabs[0]);
	const [isChooseElementTypeModalOpen, setChooseElementTypeModalOpen] = useState(false);

	const handleButtonClick = () => {
		setChooseElementTypeModalOpen(true);
	};
	
	const closeChooseElementTypeModal = () => {
		setChooseElementTypeModalOpen(false);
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
			{isChooseElementTypeModalOpen && (
				<ChooseElementTypeModal
					isOpen={isChooseElementTypeModalOpen}
					keyOfBlock="?" 
					setToggle={closeChooseElementTypeModal}
					onAdd={() => {
						
						closeChooseElementTypeModal();
					}}
				/>
			)}
		</>
	);
};

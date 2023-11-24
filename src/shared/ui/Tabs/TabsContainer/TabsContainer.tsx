import { useState } from 'react';

import { Button, ButtonTheme, ButtonSize } from 'shared/ui/Button/Button';

import Tabs, { Tab } from '../Tabs';

import cls from './TabsContainer.module.scss';

export const TabsContainer = ({ tabs }: { tabs: Tab[] }) => {
	const [activeTab, setActive] = useState(tabs[0]);
	const [showDropdown, setShowDropdown] = useState(false);
	const [selectedOption, setSelectedOption] = useState('');

	const handleOptionClick = (option: string) => {
		setSelectedOption(option);
		setShowDropdown(false);
	
		console.log('Selected option:', option);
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
								onClick={() => setShowDropdown(!showDropdown)}
							>
								{activeTab.buttonText} <span>▼</span>
							</Button>
							{showDropdown && (
								<div className={cls.dropdownList}>
									{activeTab.dropdownChoices &&
                    activeTab.dropdownChoices.map((choice, index) => (
                    	<div
                    		key={index}
                    		className={cls.dropdownItem}
                    		onClick={() => handleOptionClick(choice)}
                    	>
                    		{choice}
                    	</div>
                    ))}
								</div>
							)}
						</div>
					</div>
				)}
			</div>
			{activeTab.content && <activeTab.content />}
		</>
	);
};




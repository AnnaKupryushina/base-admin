import { PropsWithChildren } from 'react';

import { Button, ButtonSize, ButtonVariant } from 'shared/ui/Button/Button';
import { OptionValue } from 'shared/ui/Select/type';
import Tabs, { Tab } from 'shared/ui/Tabs/Tabs';

import cls from './TabsContainer.module.scss';

interface TabsProps <T extends OptionValue>{
	tabs: Tab<T>[];
	activeTab: Tab<T>;
	setActive: React.Dispatch<React.SetStateAction<Tab<T>>>;
	onClick?: () => void;
}

export const TabsContainer = <T extends OptionValue,>({
	tabs,
	activeTab,
	setActive,
	onClick,
	children,
}: PropsWithChildren<TabsProps<T>>) => {
	return (
		<>
			<div>
				<Tabs
					items={tabs}
					activeTabTitle={activeTab.title}
					onTabChange={setActive}
					tabsContainerClass={cls.tabsContainer}
				/>
				{activeTab.buttonText &&
					<div className={cls.createButtonContainer}>
						<Button
							className={cls.createButton}
							variant={ButtonVariant.Contained}
							size={ButtonSize.M}
							onClick={onClick}
						>
							{activeTab.buttonText}
						</Button>
					</div>
				}
			</div>
			{activeTab.content ? <activeTab.content /> : null}
			{children ?? null}
		</>
	);
};
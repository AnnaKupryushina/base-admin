import React, { Dispatch, FC, SetStateAction } from 'react';
import cn from 'classnames';

import { BusinessProcess } from 'pages/BusinessProcessPage/BusinessProcessPage/BusinessProcessPage';

import cls from './Tabs.module.scss';
import { SelectItem } from '../Select/type';
export interface Tab {
	title: string;
	icon: FC<React.SVGProps<SVGSVGElement>>;
	content: () => JSX.Element;
	buttonText: string;
	dropdownChoices: SelectItem<BusinessProcess>[];
}

interface TabsProps {
	items: Tab[];
	activeTabTitle: string;
	onTabChange: Dispatch<SetStateAction<Tab>>;
	tabsContainerClass: string;
}

const Tabs: React.FC<TabsProps> = ({
	items,
	activeTabTitle,
	onTabChange,
	tabsContainerClass,
}) => {
	return (
		<div className={tabsContainerClass}>
			{items.map((item) => (
				<div
					key={item.title}
					className={cn(cls.tab, { [cls.active]: activeTabTitle === item.title })}
					onClick={() => {
						onTabChange(item);}}
				>
					<item.icon />
					{item.title}
				</div>
			))}
		</div>
	);
};

export default Tabs;

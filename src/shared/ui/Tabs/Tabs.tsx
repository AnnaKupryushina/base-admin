import React from 'react';

import cls from './Tabs.module.scss'

import cn from 'classnames';

interface Tab {
  tabType: string;
  title: string;
  icon: JSX.Element;
}

interface TabsProps {
    items: Tab[];
    activeTabTitle: string;
    onTabChange: Dispatch<SetStateAction<Tab>>;

    tabsContainerClass: string;
    tabClass: string;
  }
  
  const Tabs: React.FC<TabsProps> = ({
    items,
    activeTab,
    onTabChange,
    tabsContainerClass,
    tabClass, }) => {
    return (
        <div className={tabsContainerClass}>
        {items.map((item) => (
          <div
            key={item.tabType}
            className={cn(cls.tab, { [cls.active]: activeTabTitle === item.title })}
	    onClick={() => onTabChange(item)}

          >
            {item.icon}
            {item.title}
          </div>
        ))}
      </div>
      
      );
};

export default Tabs;

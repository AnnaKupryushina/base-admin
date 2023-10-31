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
    activeTab: string;
    onTabChange: (tab: string) => void;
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
            className={cn(tabClass, { [cls.active]: activeTab === item.tabType })}
            onClick={() => onTabChange(item.tabType)}
          >
            {item.icon}
            {item.title}
          </div>
        ))}
      </div>
      
      );
};

export default Tabs;

import { Dispatch, FC, SetStateAction } from 'react';

import cls from './Tabs.module.scss'

import cn from 'classnames';

export interface Tab {
  title: string;
  icon: FC<React.SVGProps<SVGSVGElement>>;
  content: () => JSX.Element;
  buttonText: string;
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
   <item.icon />
            {item.title}
          </div>
        ))}
      </div>
      
      );
};

export default Tabs;

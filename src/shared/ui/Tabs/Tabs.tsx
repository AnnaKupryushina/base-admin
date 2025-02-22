import { Dispatch, FC, SetStateAction } from 'react';
import cn from 'classnames';

import { OptionValue } from '../Select/type';

import cls from './Tabs.module.scss';

export interface Tab<T extends OptionValue> {
  type: number;
  title: string;
  icon: FC<React.SVGProps<SVGSVGElement>>;
  content?: () => JSX.Element;
  buttonText: string;
}

interface TabsProps<T extends OptionValue> {
  items: Tab<T>[];
  activeTabTitle: string;
  onTabChange: Dispatch<SetStateAction<Tab<T>>>;
  tabsContainerClass: string;
}

const Tabs = <T extends OptionValue>({ items, activeTabTitle, onTabChange, tabsContainerClass }: TabsProps<T>) => {
  return (
    <div className={tabsContainerClass}>
      {items.map(item => (
        <div
          key={item.title}
          className={cn(cls.tab, { [cls.active]: activeTabTitle === item.title })}
          onClick={() => {
            onTabChange(item);
          }}>
          <item.icon width={24} height={24} />
          {item.title}
        </div>
      ))}
    </div>
  );
};

export default Tabs;

import { PropsWithChildren } from 'react';

import { OptionValue } from 'shared/ui/Select/type';
import Tabs, { Tab } from 'shared/ui/Tabs/Tabs';

import cls from './TabsContainer.module.scss';

interface TabsProps<T extends OptionValue> {
  tabs: Tab<T>[];
  activeTab: Tab<T>;
  setActive: React.Dispatch<React.SetStateAction<Tab<T>>>;
}

export const TabsContainer = <T extends OptionValue>({
  tabs,
  activeTab,
  setActive,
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
      </div>
      {activeTab.content ? <activeTab.content /> : null}
      {children ?? null}
    </>
  );
};

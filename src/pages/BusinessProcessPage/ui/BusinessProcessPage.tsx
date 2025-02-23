import { useState } from 'react';

import BusinessProcessesIcon from 'shared/assets/icons/businessProcesses.svg';
import CommunicationsIcon from 'shared/assets/icons/communications.svg';
import { useToggle } from 'shared/lib/hooks/useToggle';
import { Button, ButtonVariant } from 'shared/ui/Button';
import { SelectTemplate, TemplateType, DocumentsTable } from 'entities/Template';
import { TabsContainer } from 'layouts/User';

import { BusinessProcessModal } from './BusinessProcessModal/BusinessProcessModal';
import { TemplateModal } from './TemplateModal/TemplateModal';

import cls from './BusinessProcess.module.scss';

const TABS = [
  {
    type: TemplateType.Business,
    title: 'Бизнес-процессы',
    icon: BusinessProcessesIcon,
    buttonText: 'Добавить Бизнес-процесс',
  },
  {
    type: TemplateType.Communications,
    title: 'Коммуникации',
    icon: CommunicationsIcon,
    buttonText: 'Добавить Коммуникацию',
  },
];

export const BusinessProcessPage = () => {
  const [activeTab, setActive] = useState(TABS[0]);
  const [templateId, setTemplateId] = useState<number | null>(null);
  const [templateIdForList, setTemplateIdForList] = useState<number | null>(null);

  const [isChooseElTypeModalOpen, toggleChooseElTypeModal, setToggle] = useToggle(false);
  const [isOpenTemplate, setOpenTemplate] = useToggle(false);

  return (
    <>
      <TabsContainer tabs={TABS} activeTab={activeTab} setActive={setActive}>
        <>
          <div className={cls.header}>
            <SelectTemplate
              className={cls.select}
              value={templateIdForList}
              setValue={setTemplateIdForList}
              type={activeTab.type}
            />
            <div className={cls.createButtonContainer}>
              <Button className={cls.createButton} variant={ButtonVariant.Contained} onClick={toggleChooseElTypeModal}>
                {activeTab.buttonText}
              </Button>
            </div>
          </div>
          <DocumentsTable templateId={templateIdForList} />
        </>
      </TabsContainer>
      <BusinessProcessModal
        isOpen={isChooseElTypeModalOpen}
        onClose={() => setToggle(false)}
        type={activeTab.type}
        setOpenTemplate={setOpenTemplate}
        setTemplateId={setTemplateId}
      />
      <TemplateModal
        key={templateId}
        isOpen={isOpenTemplate}
        onClose={() => {
          setOpenTemplate();
          setTemplateId(null);
        }}
        templateId={+templateId}
      />
    </>
  );
};

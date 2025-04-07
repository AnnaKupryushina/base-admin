import { useState } from 'react';

import { Button, ButtonVariant } from 'shared/ui/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import { SelectTemplate } from 'entities/Template';

import cls from './BusinessProcessModal.module.scss';

interface BusinessProcessModalProps {
  isOpen: boolean;
  onClose: () => void;
  setOpenTemplate: () => void;
  setTemplateId: React.Dispatch<React.SetStateAction<number>>;
  type: number;
}

export const BusinessProcessModal = ({
  isOpen,
  onClose,
  setOpenTemplate,
  setTemplateId,
  type,
}: BusinessProcessModalProps) => {
  const [id, setId] = useState<number>(null);

  const onCancel = () => {
    setId(null);
    onClose();
  };

  const handleAddDocument = () => {
    setOpenTemplate();
    onCancel();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <SelectTemplate
        className={cls.select}
        value={+id}
        setValue={(value: number) => {
          setId(value);
          setTemplateId(value);
        }}
        type={type}
        active={true}
      />
      <div className={cls.buttonsContainer}>
        <Button variant={ButtonVariant.Outlined} onClick={onCancel}>
          Закрыть
        </Button>
        <Button disabled={!id} variant={ButtonVariant.Contained} onClick={handleAddDocument}>
          Создать документ
        </Button>
      </div>
    </Modal>
  );
};

import { useState, useCallback, Dispatch, SetStateAction } from 'react';
import { useFormContext } from 'react-hook-form';

import { Modal } from 'shared/ui/Modal/Modal';
import { Select } from 'shared/ui/Select/ControlledSelect';
import { Button, ButtonVariant } from 'shared/ui/Button';
import { insertElement } from 'shared/lib/helpers/array/insertElement';
import { BlockPath } from 'shared/ui/Form';

import { blockTypesOptions } from '../../../Components/constants';
import { BlockType } from '../../../../../model/types/Template';

import cls from './ChooseElementTypeModal.module.scss';

interface ChooseElementTypeProps {
  isOpen: boolean;
  keyOfBlock: string;
  setToggle: (isOpen: boolean) => void;
  index: number;
  setOrder: Dispatch<SetStateAction<string[]>>;
}

export const ChooseElementTypeModal = ({ isOpen, keyOfBlock, setToggle, setOrder, index }: ChooseElementTypeProps) => {
  const [blockType, setBlockType] = useState<BlockType>(null);

  const { setValue } = useFormContext();

  const onCancel = useCallback(() => {
    setBlockType(null);
    setToggle(false);
  }, [setToggle]);

  const addBlock = useCallback(() => {
    setOrder(order => insertElement(order, index, keyOfBlock));
    setValue(`${BlockPath.Fields}.${keyOfBlock}.${BlockPath.Type}`, blockType);
    onCancel();
  }, [blockType, index, keyOfBlock, onCancel, setOrder, setValue]);

  return (
    <Modal isOpen={isOpen} onClose={onCancel} className={cls.container}>
      <Select<BlockType>
        className={cls.select}
        label="Выберите блок"
        options={blockTypesOptions}
        onChange={setBlockType}
        value={blockType}
        removeEmpty
      />
      <div className={cls.buttons}>
        <Button onClick={onCancel} variant={ButtonVariant.Outlined}>
          Cancel
        </Button>
        <Button disabled={!String(blockType)} onClick={addBlock} variant={ButtonVariant.Contained}>
          Add
        </Button>
      </div>
    </Modal>
  );
};

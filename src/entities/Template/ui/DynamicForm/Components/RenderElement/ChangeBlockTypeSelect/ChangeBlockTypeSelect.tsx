import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

import { BlockPath, ControlledFormSelect } from 'shared/ui/Form';
import { SelectItem } from 'shared/ui/Select/type';

import { BlockType, noneOptions } from '../../../../../model/types/Template';
import { blockTypesOptions } from '../../constants';

interface ChangeBlockTypeSelectProps {
  name: string;
  defaultValue: BlockType;
  hidden: boolean;
  isRegister: boolean;
}

export const ChangeBlockTypeSelect = ({ name, defaultValue, hidden, isRegister }: ChangeBlockTypeSelectProps) => {
  const { setValue, unregister } = useFormContext();

  const path = `${name}.${BlockPath.Type}`;

  useEffect(() => {
    if (noneOptions.includes(defaultValue)) {
      unregister(`${name}.${BlockPath.Options}`);
    }

    setValue(path, defaultValue);
  }, [defaultValue, name, path, setValue, unregister]);

  return (
    <ControlledFormSelect<BlockType>
      name={path}
      label="Тип блока"
      defaultValue={defaultValue as unknown as SelectItem<BlockType>}
      options={blockTypesOptions}
      hidden={hidden}
      removeEmpty
      isRegister={isRegister}
    />
  );
};

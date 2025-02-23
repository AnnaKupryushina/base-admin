import { Dispatch, SetStateAction, useState } from 'react';
import cn from 'classnames';
import { useFormContext } from 'react-hook-form';

import { EditButtonIcon, DeleteButtonIcon, AddButtonIcon } from 'shared/ui/Button';
import { BlockPath } from 'shared/ui/Form';

import { EditingContext } from '../context';
import { Input } from './Blocks/Input/Input';
import { Select } from './Blocks/Select/Select';
import { TextBlock } from './Blocks/TextBlock/TextBlock';
import { Label } from './Blocks/Label/Label';
import { CheckBox } from './Blocks/CheckBox/CheckBox';
import { RadioGroup } from './Blocks/RadioGroup/RadioGroup';
import { BlockType } from '../../../../model/types/Template';
import { Status, TemplateView } from '../../../../model/types/Status';

import cls from './RenderElement.module.scss';

const RenderBlock = ({ path }: { path: string }) => {
  const { watch } = useFormContext();

  const type: BlockType = watch(`${path}.${BlockPath.Type}`);

  const blocks = {
    [BlockType.Input]: <Input name={path} />,
    [BlockType.Select]: <Select name={path} />,
    [BlockType.TextEditor]: <TextBlock name={path} />,
    [BlockType.Date]: <Input name={path} type={BlockType.Date} />,
    [BlockType.DateTime]: <Input name={path} type={BlockType.DateTime} />,
    [BlockType.Number]: <Input name={path} type={BlockType.Number} />,
    [BlockType.Label]: <Label name={path} />,
    [BlockType.CheckBox]: <CheckBox name={path} />,
    [BlockType.RadioButton]: <RadioGroup name={path} />,
    [BlockType.File]: <Input name={path} type={BlockType.File} />,
  };

  return blocks[type];
};

interface RenderBlockProps {
  keyOfBlock: string;
  index: number;
  initialStatus: Status;
  type: TemplateView;
  onAddButtonClick?: (index: number) => void;
  setOrder?: Dispatch<SetStateAction<string[]>>;
}

export const RenderElement = ({
  keyOfBlock,
  onAddButtonClick,
  index,
  setOrder,
  initialStatus,
  type,
}: RenderBlockProps) => {
  const [status, setStatus] = useState(initialStatus);

  const { unregister } = useFormContext();

  const path = `${BlockPath.Fields}.${keyOfBlock}`;

  return (
    <EditingContext.Provider value={{ status, index, setOrder, type }} key={keyOfBlock}>
      <div
        className={cn(cls.block, {
          [cls.isEditing]: status === Status.Editing,
          [cls.isTemplate]: type === TemplateView.Template,
        })}>
        <AddButtonIcon
          className={cls.add}
          onClick={() => onAddButtonClick?.(index - 1)}
          hidden={status !== Status.Editing}
        />
        <RenderBlock path={path} />
        <EditButtonIcon
          className={cls.edit}
          onClick={() => setStatus(status => (status === Status.Editing ? Status.Preview : Status.Editing))}
          hidden={status === Status.User}
        />
        <DeleteButtonIcon
          className={cls.delete}
          onClick={() => {
            unregister(path);
            setOrder(order => order.filter(key => key !== keyOfBlock));
          }}
          hidden={status !== Status.Editing}
        />
        <AddButtonIcon
          className={cls.add}
          onClick={() => onAddButtonClick?.(index)}
          hidden={status !== Status.Editing}
        />
      </div>
    </EditingContext.Provider>
  );
};

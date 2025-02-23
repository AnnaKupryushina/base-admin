import { useContext, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

import { BlockPath, FormSelect, FormMultiSelect } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { EditingContext } from '../../../context';
import { BlockName, BlockType } from '../../../../../../model/types/Template';
import { Labels } from '../../../../../../model/types/Labels';
import { Status, TemplateView } from '../../../../../../model/types/Status';
import { Validation } from '../../Validation/Validation';

interface LabelProps {
  name: string;
}

export const Label = ({ name, ...restProps }: LabelProps) => {
  const { register, setValue } = useFormContext();

  const { status, type } = useContext(EditingContext);

  useEffect(() => {
    const path = `${name}.${BlockPath.Label}`;

    register(path, { [name]: { [BlockPath.Label]: BlockName.Label } });
    setValue(path, 'Label');
  }, [name, register, setValue]);

  return (
    <>
      <FormSelect
        {...restProps}
        name={`${BlockPath.Values}.${name}`}
        formPath={name}
        label={Labels.ChooseLabels}
        hidden={status === Status.Editing}
        disabled={status === Status.Preview}
        isRegister={type === TemplateView.Implementation}
      />
      <ChangeBlockTypeSelect
        name={name}
        defaultValue={BlockType.Label}
        hidden={status !== Status.Editing}
        isRegister={type === TemplateView.Template}
      />
      <FormMultiSelect
        {...restProps}
        name={`${name}.${BlockPath.Options}`}
        label={Labels.ChooseLabels}
        initialOptions={[]}
        isMulti={true}
        hidden={status !== Status.Editing}
        isRegister={type === TemplateView.Template}
      />
      <Validation name={name} validation={{ required: true }} />
    </>
  );
};

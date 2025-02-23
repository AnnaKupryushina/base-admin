import { useContext } from 'react';

import { FormRadioGroup, BlockPath, FormMultiSelect, FormInput } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { EditingContext } from '../../../context';
import { BlockType } from '../../../../../../model/types/Template';
import { Labels } from '../../../../../../model/types/Labels';
import { Status, TemplateView } from '../../../../../../model/types/Status';
import { Validation } from '../../Validation/Validation';

interface RadioGroupProps {
  name: string;
}

export const RadioGroup = ({ name, ...restProps }: RadioGroupProps) => {
  const { status, type } = useContext(EditingContext);

  return (
    <>
      <FormRadioGroup
        {...restProps}
        name={`${BlockPath.Values}.${name}`}
        formPath={name}
        hidden={status === Status.Editing}
        disabled={status === Status.Preview}
        isRegister={type === TemplateView.Implementation}
      />
      <ChangeBlockTypeSelect
        name={name}
        defaultValue={BlockType.RadioButton}
        hidden={status !== Status.Editing}
        isRegister={type === TemplateView.Template}
      />
      <FormInput
        label={Labels.Label}
        name={`${name}.${BlockPath.Label}`}
        hidden={status !== Status.Editing}
        isRegister={type === TemplateView.Template}
      />
      <FormMultiSelect
        label={Labels.Options}
        name={`${name}.${BlockPath.Options}`}
        initialOptions={[]}
        isMulti={true}
        hidden={status !== Status.Editing}
        isRegister={type === TemplateView.Template}
      />
      <Validation name={name} validation={{ required: true }} />
    </>
  );
};

import { useContext } from 'react';

import { FormInput, FormTextEditor, BlockPath } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { BlockType } from '../../../../../../model/types/Template';
import { Labels } from '../../../../../../model/types/Labels';
import { Status, TemplateView } from '../../../../../../model/types/Status';
import { EditingContext } from '../../../context';
import { Validation } from '../../Validation/Validation';

interface TextBlockProps {
  name: string;
}

export const TextBlock = ({ name, ...restProps }: TextBlockProps) => {
  const { status, type } = useContext(EditingContext);

  return (
    <>
      <FormTextEditor
        {...restProps}
        name={`${BlockPath.Values}.${name}`}
        formPath={name}
        hidden={status === Status.Editing}
        readOnly={status === Status.Preview}
        isRegister={type === TemplateView.Implementation}
      />
      <ChangeBlockTypeSelect
        name={name}
        defaultValue={BlockType.TextEditor}
        hidden={status !== Status.Editing}
        isRegister={type === TemplateView.Template}
      />
      <FormInput
        label={Labels.Label}
        name={`${name}.${BlockPath.Label}`}
        hidden={status !== Status.Editing}
        isRegister={type === TemplateView.Template}
      />
      <Validation name={name} validation={{ required: true }} />
    </>
  );
};

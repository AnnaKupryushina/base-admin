import { useContext } from 'react';

import { FormCheckBox, ValidationPath } from 'shared/ui/Form';

import { EditingContext } from '../../context';
import { Status, TemplateView } from '../../../../../model/types/Status';
import { Labels } from '../../../../../model/types/Labels';

export interface Validation {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
}

interface ValidationProps {
  name: string;
  validation: Validation;
}

export const Validation = ({ name, validation }: ValidationProps) => {
  const { status, type } = useContext(EditingContext);

  return (
    validation.required && (
      <FormCheckBox
        name={`${name}.${ValidationPath.Required}`}
        label={Labels.Required}
        hidden={status !== Status.Editing}
        isRegister={type === TemplateView.Template}
      />
    )
  );
};

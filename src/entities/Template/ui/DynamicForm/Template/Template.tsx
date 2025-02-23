import { FormProvider, UseFormReturn } from 'react-hook-form';

import { FieldsGroup } from './FieldsGroup';
import { FormData } from '../../../model/types/FormData';
import { Template as TemplateI } from '../../../model/types/Template';

import cls from './Template.module.scss';

interface TemplateProps {
  methods: UseFormReturn<FormData>;
  initialValues: TemplateI;
}

export const Template = ({ methods, initialValues }: TemplateProps) => {
  return (
    <FormProvider {...methods}>
      <div className={cls.container}>
        <FieldsGroup className={cls.fieldsGroup} initialValues={initialValues} />
      </div>
    </FormProvider>
  );
};

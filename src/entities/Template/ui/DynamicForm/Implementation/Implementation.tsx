import { FormProvider, UseFormReturn } from 'react-hook-form';

import { RenderElement } from '../Components/RenderElement/RenderElement';
import { Status, TemplateView } from '../../../model/types/Status';
import { FormData } from '../../../model/types/FormData';
import { Template } from '../../../model/types/Template';

import cls from './Implementation.module.scss';

interface ImplementationProps {
  methods: UseFormReturn<FormData>;
  initialValues: Template;
}

export const Implementation = ({ methods, initialValues }: ImplementationProps) => {
  return (
    <FormProvider {...methods}>
      <div className={cls.container}>
        <div className={cls.title}>{initialValues.title}</div>
        <div className={cls.document}>
          {/* <ScrollToError /> */}
          {initialValues.order.map((keyOfBlock, index) => (
            <RenderElement
              key={keyOfBlock}
              keyOfBlock={keyOfBlock}
              index={index}
              initialStatus={Status.User}
              type={TemplateView.Implementation}
            />
          ))}
        </div>
      </div>
    </FormProvider>
  );
};

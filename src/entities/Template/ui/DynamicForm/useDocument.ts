import { useCallback } from 'react';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';

import { useTemplate } from './useTemplate';
import { FormData } from '../../model/types/FormData';
import { updateDocument } from '../../model/services/updateDocument';
import { createDocument } from '../../model/services/createDocument';
import { fetchDocuments } from 'entities/Template/model/services/fetchDocuments';

interface UseDocumentProps {
  templateId: number;
  documentId?: string;
  afterSubmit?: () => void;
}

export const useDocument = ({ templateId, documentId, afterSubmit }: UseDocumentProps) => {
  const dispatch = useAppDispatch();

  const { methods, initialValues } = useTemplate(templateId, true);

  const isUpdate = +documentId; //нужно ли редактировать документы? сейчас это не подключено

  const saveInfo = useCallback(() => {
    const event = isUpdate ? updateDocument : createDocument;

    methods.handleSubmit(async (data: FormData) => {
      const dataWithTemplateId = { ...data.values, templateId };
      const implementationValuesWithId = isUpdate ? { ...dataWithTemplateId, id: documentId } : dataWithTemplateId;

      const result = await dispatch(event(implementationValuesWithId));

      !(typeof result.payload !== 'string') && afterSubmit();
      //dispatch(fetchDocuments(templateId));
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, documentId, isUpdate, methods.handleSubmit, templateId]);

  return {
    methods,
    saveInfo,
    initialValues,
  };
};

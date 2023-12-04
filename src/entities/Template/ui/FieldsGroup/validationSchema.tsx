import * as Yup from 'yup';

import { REQUIRED_FIELD } from 'shared/const/validationErrors';

export const validationSchema = Yup.object({
	//assignmentOption: Yup.string().required(REQUIRED_FIELD),
	//isUnassigned: Yup.boolean(),
});

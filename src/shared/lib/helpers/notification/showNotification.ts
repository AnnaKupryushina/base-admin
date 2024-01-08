import { notify } from './notify';

export type ErrorDescription = {
	message: string;
	canceled?: boolean;
};

export const showErrorNotification = (error?: ErrorDescription) => {
	notify({
		type: 'danger',
		message: error ? error.message : 'Упс, что-то пошло не так',
	});
};

export const showSuccessNotification = (error?: ErrorDescription) => {
	notify({
		type: 'success',
		message: error ? error.message : 'Успешно',
	});
};

import { notify } from './notify';

export type ErrorDescription = {
	message: string;
	canceled?: boolean;
};

interface ApiError {
	response: { data: { error: string } };
}

export const showErrorNotification = (error: ApiError) => {
	notify({
		type: 'danger',
		message: error ? error.response.data.error : 'Упс, что-то пошло не так',
	});
};

export const showSuccessNotification = (error?: ErrorDescription) => {
	notify({
		type: 'success',
		message: error ? error.message : 'Успешно',
	});
};

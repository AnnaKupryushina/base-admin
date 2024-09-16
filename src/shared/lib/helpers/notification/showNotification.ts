import { notify } from './notify';

export type ErrorDescription = {
	message: string;
	canceled?: boolean;
};

interface ApiError {
	response?: { data: string };
	message?: string;
}

export const showErrorNotification = (error: ApiError) => {
	const message = error
		? error.response?.data
		: error.message
			? error.message
			: 'Упс, что-то пошло не так';

	notify({
		type: 'danger',
		message,
	});
};

export const showSuccessNotification = (error?: ErrorDescription) => {
	notify({
		type: 'success',
		message: error ? error.message : 'Успешно',
	});
};

import { notify } from './notify';

export type ErrorDescription = {
	message: string;
	canceled: boolean;
};

export const showErrorNotification = (error?: ErrorDescription) => {
	notify({
		type: 'danger',
		message: error ? error.message : 'Ups, Something went wrong',
	});
};

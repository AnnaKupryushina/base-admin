export const convertStringToArray = (value: string) => {
	return value?.split(',').map((element: string) => ({ value: element, displayName: element }));
};

import { useEffect } from 'react';

export const useAutosizeTextArea = (
	textAreaRef: HTMLTextAreaElement | null,
	value: string
) => {
	useEffect(() => {
		if (textAreaRef) {
			textAreaRef.style.height = '0px';
			const scrollHeight = textAreaRef.scrollHeight;

			textAreaRef.style.height = scrollHeight + 2 + 'px';
		}
	}, [textAreaRef, value]);
};

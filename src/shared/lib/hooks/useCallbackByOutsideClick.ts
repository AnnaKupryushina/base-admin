import { useEffect } from 'react';

export function useCallbackByOutsideClick(
	ref: React.MutableRefObject<HTMLElement | null>,
	callBack: () => void,
) {
	useEffect(() => {
		const handleOutsideClick = (event: MouseEvent) => {
			if (ref.current && !event.composedPath().includes(ref.current)) {
				callBack();
			}
		};

		document.body.addEventListener('mousedown', handleOutsideClick);

		return () => document.body.removeEventListener('mousedown', handleOutsideClick);
	}, [ref, callBack]);
}

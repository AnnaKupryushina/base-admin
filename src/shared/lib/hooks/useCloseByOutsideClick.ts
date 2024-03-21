import { useEffect } from 'react';

export function useCloseByOutsideClick(
	ref: React.MutableRefObject<HTMLElement | null>,
	onClose: () => void,
) {
	useEffect(() => {
		const handleOutsideClick = (event: MouseEvent) => {
			if (ref.current && !event.composedPath().includes(ref.current)) {
				onClose();
			}
		};

		document.body.addEventListener('mousedown', handleOutsideClick);

		return () => document.body.removeEventListener('mousedown', handleOutsideClick);
	}, [ref, onClose]);
}

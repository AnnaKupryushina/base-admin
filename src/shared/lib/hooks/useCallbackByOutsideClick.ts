import { useEffect } from 'react';

export function useCallbackByOutsideClick(
    ref: React.MutableRefObject<HTMLElement | null>,
    callBack: () => void,
    exeptRef?: React.MutableRefObject<HTMLElement | null>,
) {
    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (
                ref.current && !event.composedPath().includes(ref.current)
                && (exeptRef?.current ? !event.composedPath().includes(exeptRef.current) : true)
            ) {
                callBack();
            }
        };

        document.body.addEventListener('mousedown', handleOutsideClick);

        return () => document.body.removeEventListener('mousedown', handleOutsideClick);
    }, [exeptRef, ref, callBack]);
}

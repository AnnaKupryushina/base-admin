import { useCallback, useMemo, useRef, useState } from 'react';

import { NestedItem } from './type';

interface UseNestedProps {
	nested?: NestedItem[];
	checked?: boolean;
	onChange?: (checked: boolean) => void;
}

export const useNested = ({ nested, checked: propChecked, onChange }: UseNestedProps) => {
	const nestedLength = nested?.length;

	const [nestedS, setNested] = useState(new Array(nestedLength).fill(propChecked ?? false));

	const prevChecked = useRef(false);

	const checked = useMemo(() => {
		const states = new Set(nestedS);

		if (states.size > 1) {
			return prevChecked.current;
		} else {
			if (states.has(true)) {
				prevChecked.current = true;
				return true;
			} else if (states.has(false)) {
				prevChecked.current = false;
				return false;
			}
		}
	}, [nestedS]);

	const isIntermediate = useMemo(() => new Set(nestedS).size > 1, [nestedS]);

	const handleToggle = useCallback(() => {
		const newChecked = !checked;

		onChange?.(newChecked);
		setNested(new Array(nestedLength).fill(newChecked));
	}, [checked, nestedLength, onChange]);

	const toggleBlock = useCallback(() => {
		setNested(new Array(nestedLength).fill(!checked));
	}, [checked, nestedLength]);

	const onChange1 = useCallback((index: number, value: boolean) => {
		setNested(items => {
			const newItems = [...items];
			newItems[index] = value;

			return newItems;
		});
	}, []);

	return { checked, isIntermediate, handleToggle, toggleBlock, onChange1, nested: nestedS };
};

import { useCallback, useMemo, useRef, useState } from 'react';

import { NestedItem } from './type';

interface UseNestedProps {
	nested?: NestedItem[];
	checked?: boolean | null;
	onChange?: (checked: boolean) => void;
}

export const useNested = ({ nested, checked: propChecked, onChange }: UseNestedProps) => {
	const [nestedS, setNested] = useState(new Array(nested?.length).fill(propChecked ?? false));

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
		setNested(new Array(nested?.length).fill(newChecked));
	}, [checked, nested?.length, onChange]);

	const toggleBlock = useCallback(() => {
		setNested(new Array(nested?.length).fill(!checked));
	}, [checked, nested?.length]);

	const onChange1 = useCallback((index: number, value: boolean) => {
		setNested(items => {
			const newItems = [...items];
			newItems[index] = value;

			return newItems;
		});
	}, []);


	return { checked, isIntermediate, handleToggle, toggleBlock, onChange1, nested: nestedS };
};

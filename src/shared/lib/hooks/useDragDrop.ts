import { useState } from 'react';

interface DragDropOptions {
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDragEnd: () => void;
}

interface DragDropState<T> extends DragDropOptions {
  draggedIndex: number | null;
  setDraggedIndex: React.Dispatch<React.SetStateAction<number | null>>;
  items: T[];
  setItems: React.Dispatch<React.SetStateAction<T[]>>;
}

const useDragDrop = <T>(initialItems: T[]): DragDropState<T> => {
	const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
	const [items, setItems] = useState(initialItems);

	const handleDragStart = (e: React.DragEvent, index: number) => {
		setDraggedIndex(index);
	};

	const handleDragOver = (e: React.DragEvent, index: number) => {
		e.preventDefault();
		if (draggedIndex === null || draggedIndex === index) return;

		const updatedItems = [...items];
		const draggedItem = updatedItems[draggedIndex];

		updatedItems.splice(draggedIndex, 1);
		updatedItems.splice(index, 0, draggedItem);
		setItems(updatedItems);
		setDraggedIndex(index);
	};

	const handleDragEnd = () => {
		setDraggedIndex(null);
	};

	return {
		draggedIndex,
		setDraggedIndex,
		items,
		setItems,
		onDragStart: handleDragStart,
		onDragOver: handleDragOver,
		onDragEnd: handleDragEnd,
	};
};

export { useDragDrop };

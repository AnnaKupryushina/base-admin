import { PropsWithChildren } from 'react';
import cn from 'classnames';

import { DragDropState } from 'shared/lib/hooks/useDragDrop';

import cls from './Draggable.module.scss';

interface DraggableProps<T> extends DragDropState<T> {
  index: number;
  tag?: keyof JSX.IntrinsicElements;
  className?: string;
  role?: string;
}

export const Draggable = <T,>({
  index,
  tag: CustomTag,
  className,
  children,
  ...rest
}: PropsWithChildren<DraggableProps<T>>) => {
  const { draggedIndex, onDragStart, onDragOver, onDragEnd, role } = rest;

  return (
    <CustomTag
      role={role}
      className={cn(cls.draggable, className, { [cls.dragged]: draggedIndex === index })}
      onDragStart={e => onDragStart(e, index)}
      onDragOver={e => onDragOver(e, index)}
      onDragEnd={onDragEnd}
      draggable>
      {children}
    </CustomTag>
  );
};

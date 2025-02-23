import classNames from 'classnames';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { arrowsSlice } from 'entities/Arrow/model/slice/ArrowSlice';

import { Side } from '../../Route/model/type';

import cls from './Points.module.scss';

const getStyle = (percent: number, shift: number) => `calc(${percent}% - ${shift}px)`;

const getCoord = (side: Side, leftPoint: number, rightPoint: number) => {};

const pointsCoord = {
  1: { top: getStyle(0, 6), left: getStyle(25, 6) },
  2: { top: getStyle(0, 6), left: getStyle(50, 6) },
  3: { top: getStyle(0, 6), left: getStyle(75, 6) },
  4: { top: getStyle(50, 6), left: getStyle(100, 6) },
  5: { top: getStyle(100, 6), left: getStyle(75, 6) },
  6: { top: getStyle(100, 6), left: getStyle(50, 6) },
  7: { top: getStyle(100, 6), left: getStyle(25, 6) },
  8: { top: getStyle(50, 6), left: getStyle(0, 6) },
};

interface PointsProps {
  togglePoints: boolean;
  parentId: string;
}

export const Points = ({ togglePoints, parentId }: PointsProps) => {
  const dispatch = useAppDispatch();

  return Object.entries(pointsCoord).map(([number, coord]) => {
    return (
      <div
        key={number}
        id={parentId + number}
        className={classNames(cls.point, { [cls.notVisible]: !togglePoints })}
        style={coord}
        onClick={() => {
          dispatch(arrowsSlice.actions.addArrow({ parentId, number }));
        }}
      />
    );
  });
};

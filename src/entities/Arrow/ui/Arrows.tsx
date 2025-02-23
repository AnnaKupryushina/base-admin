import Xarrow from 'react-xarrows';

export const Arrows = ({ arrows }: { arrows: { start: string; end: string }[] }) => {
  return arrows.map(arrow => (
    <Xarrow
      key={arrow.start + arrow.end}
      start={arrow.start}
      end={arrow.end}
      strokeWidth={2}
      headSize={6}
      curveness={0.8}
    />
  ));
};

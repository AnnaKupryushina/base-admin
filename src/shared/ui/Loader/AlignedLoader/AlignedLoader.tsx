import { Loader } from '../Loader/Loader';

import cls from './AlignedLoader.module.scss';

export const AlignedLoader = () => {
  return (
    <div className={cls.loaderContainer}>
      <Loader />
    </div>
  );
};

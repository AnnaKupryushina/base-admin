import { MainContainer } from 'layouts/User';

//import cls from './Main.module.scss';

const HEADER = {
  title: 'Задачи',
  primaryButton: {
    text: 'Добавить задачу',
  },
};

export const MainPage = () => {
  return <MainContainer header={HEADER}></MainContainer>;
};

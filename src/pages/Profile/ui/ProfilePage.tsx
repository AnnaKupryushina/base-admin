//import { Profile } from 'entities/Profile';
import { MainContainer } from 'layouts/User';

//import cls from './Profile.module.scss';

const HEADER = {
  title: 'Профиль',
  primaryButton: {
    text: 'Редактировать',
  },
};

export const ProfilePage = () => {
  return <MainContainer header={HEADER}></MainContainer>;
};

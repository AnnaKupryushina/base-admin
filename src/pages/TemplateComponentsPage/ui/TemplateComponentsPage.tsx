import { MainContainer } from 'layouts/User';

//import cls from './Templates.module.scss';

const templates = [
  { id: '1', title: '1', createdAt: '', type: '' },
  { id: '2', title: '2', createdAt: '', type: '' },
  { id: '3', title: '3', createdAt: '', type: '' },
];

const HEADER = {
  title: 'Компоненты',
};

export const TemplateComponentsPage = () => {
  return (
    <MainContainer header={HEADER}>
      <>
        {templates.map(element => (
          <div key={element.id}>{element.title}</div>
        ))}
      </>
    </MainContainer>
  );
};

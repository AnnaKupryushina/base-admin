import { PropsWithChildren } from 'react';

import { Container } from './Container/Container';
import { Content } from './Content/Content';
import { ContentHeader, ContentHeaderProps } from './ContentHeader/ContentHeader';

export const MainContainer = ({ header, children }: PropsWithChildren<{ header: ContentHeaderProps }>) => {
  return (
    <Container>
      <ContentHeader {...header} />
      <Content>{children}</Content>
    </Container>
  );
};

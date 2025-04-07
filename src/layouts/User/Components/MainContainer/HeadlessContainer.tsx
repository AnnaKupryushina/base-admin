import { PropsWithChildren, ReactNode } from 'react';

import { Container } from './Container/Container';
import { Content } from './Content/Content';

interface HeadlessContainerProps {
  header: ReactNode;
}

export const HeadlessContainer = ({ header, children }: PropsWithChildren<HeadlessContainerProps>) => {
  return (
    <Container>
      {header}
      <Content>{children}</Content>
    </Container>
  );
};

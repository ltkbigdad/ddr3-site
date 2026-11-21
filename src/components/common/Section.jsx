import styled from 'styled-components';
import Container from './Container';

const Wrapper = styled.section`
  display: flex;
  align-items: center;
  min-height: ${({ theme }) => theme.sectionMinHeight};
  min-height: ${({ theme }) => theme.sectionMinHeightSvh};
  padding-block: clamp(48px, 8vw, 96px);
  background: ${({ theme, $tone }) =>
    $tone === 'dark' ? theme.colors.black : $tone === 'gray' ? theme.colors.gray100 : theme.colors.white};
  color: ${({ theme, $tone }) => ($tone === 'dark' ? theme.colors.white : theme.colors.black)};
`;

// tone: 'light' | 'gray' | 'dark'
export default function Section({ tone = 'light', children, ...rest }) {
  return (
    <Wrapper $tone={tone} {...rest}>
      <Container>{children}</Container>
    </Wrapper>
  );
}

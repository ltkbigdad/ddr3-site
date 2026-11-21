import styled from 'styled-components';
import { media } from '../../styles/theme';
import { differentials } from '../../config/content';
import Section from '../common/Section';
import Icon from '../common/Icon';

const Grid = styled.ul`
  display: grid; gap: 28px 24px; margin-top: 28px;
  ${media.sm} { grid-template-columns: repeat(2, 1fr); }
  ${media.lg} { grid-template-columns: repeat(3, 1fr); }
`;
const Item = styled.li`
  display: grid; grid-template-columns: auto 1fr; gap: 14px; align-items: start;
  .ico { color: ${({ theme }) => theme.colors.yellowDark}; margin-top: 2px; }
  h3 { margin: 0 0 4px; font-size: 1.2rem; }
  p { margin: 0; color: ${({ theme }) => theme.colors.textMuted}; }
`;

export default function Differentials() {
  return (
    <Section aria-labelledby="dif-title">
      <h2 id="dif-title">Por que escolher a DDR3</h2>
      <Grid>
        {differentials.map((d) => (
          <Item key={d.title}>
            <span className="ico"><Icon name={d.icon} size={32} /></span>
            <div><h3>{d.title}</h3><p>{d.text}</p></div>
          </Item>
        ))}
      </Grid>
    </Section>
  );
}

import styled from 'styled-components';
import { media } from '../../styles/theme';
import Icon from '../common/Icon';
import WhatsAppButton from '../common/WhatsAppButton';
import { serviceMessage } from '../../config/whatsapp';

const Head = styled.div`
  display: flex; align-items: center; gap: 12px; margin-bottom: 24px;
  h2 { margin: 0; }
  .ico { display: grid; place-items: center; width: 48px; height: 48px; border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.yellow}; color: ${({ theme }) => theme.colors.black}; flex: none; }
`;
const Grid = styled.ul`
  display: grid; gap: 16px;
  ${media.sm} { grid-template-columns: repeat(2, 1fr); }
  ${media.lg} { grid-template-columns: repeat(3, 1fr); }
`;
const Card = styled.li`
  display: flex; flex-direction: column; gap: 10px; padding: 24px;
  background: ${({ theme, $dark }) => ($dark ? theme.colors.blackSoft : theme.colors.white)};
  border: 1px solid ${({ theme, $dark }) => ($dark ? theme.colors.gray700 : theme.colors.gray300)};
  border-radius: ${({ theme }) => theme.radius.md};
  h3 { margin: 0; font-size: 1.2rem; }
  p { margin: 0; color: ${({ theme, $dark }) => ($dark ? theme.colors.textMutedOnDark : theme.colors.textMuted)}; }
  .ico { color: ${({ theme }) => theme.colors.yellowDark}; }
  ul { display: grid; gap: 4px; font-size: .92rem; margin-bottom: 8px; }
  li.b { display: flex; gap: 8px; align-items: center; }
  li.b svg { color: ${({ theme }) => theme.colors.yellowDark}; flex: none; }
  .cta { margin-top: auto; }
`;

// kind: 'digital' | 'tecnica'. tone: 'light' | 'dark' (fundo da seção).
export default function ServiceCategory({ category, kind, tone = 'light' }) {
  const dark = tone === 'dark';
  return (
    <div id={category.id}>
      <Head>
        <span className="ico"><Icon name={category.icon} /></span>
        <h2>{category.title}</h2>
      </Head>
      <Grid>
        {category.services.map((sv) => (
          <Card key={sv.name} $dark={dark}>
            <span className="ico"><Icon name={sv.icon} size={28} /></span>
            <h3>{sv.name}</h3>
            <p>{sv.description}</p>
            <ul aria-label={`Benefícios de ${sv.name}`}>
              {sv.benefits.map((b) => <li className="b" key={b}><Icon name="Check" size={16} />{b}</li>)}
            </ul>
            <div className="cta">
              <WhatsAppButton variant={dark ? 'primary' : 'dark'} message={serviceMessage(kind, sv.name)}>
                {kind === 'digital' ? 'Solicitar orçamento' : 'Solicitar atendimento'}
              </WhatsAppButton>
            </div>
          </Card>
        ))}
      </Grid>
    </div>
  );
}

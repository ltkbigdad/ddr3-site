import { Link } from 'react-router-dom';
import styled, { css } from 'styled-components';

const variants = {
  primary: css`
    background: ${({ theme }) => theme.colors.yellow};
    color: ${({ theme }) => theme.colors.black};
    border-color: ${({ theme }) => theme.colors.yellow};
    &:hover { background: ${({ theme }) => theme.colors.yellowDark}; border-color: ${({ theme }) => theme.colors.yellowDark}; }
  `,
  dark: css`
    background: ${({ theme }) => theme.colors.black};
    color: ${({ theme }) => theme.colors.white};
    border-color: ${({ theme }) => theme.colors.black};
    &:hover { background: ${({ theme }) => theme.colors.gray700}; }
  `,
  outline: css`
    background: transparent;
    color: inherit;
    border-color: currentColor;
    &:hover { background: rgba(255,196,0,.15); }
  `,
};

const base = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 12px 24px;
  border: 2px solid transparent;
  border-radius: ${({ theme }) => theme.radius.pill};
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: background .2s, border-color .2s;
  ${({ $variant }) => variants[$variant]}
  &:disabled { opacity: .6; cursor: not-allowed; }
`;

const StyledLink = styled(Link)`${base}`;
const StyledAnchor = styled.a`${base}`;
const StyledButton = styled.button`${base}`;

// Interno: <Button to="/contato">. Externo: <Button href="https://...">. Ação: <Button onClick>.
export default function Button({ to, href, variant = 'primary', children, ...rest }) {
  if (to) return <StyledLink to={to} $variant={variant} {...rest}>{children}</StyledLink>;
  if (href) {
    return (
      <StyledAnchor href={href} $variant={variant} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </StyledAnchor>
    );
  }
  return <StyledButton type="button" $variant={variant} {...rest}>{children}</StyledButton>;
}

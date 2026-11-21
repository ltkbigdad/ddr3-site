import styled from 'styled-components';

const Nav = styled.nav`
  display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px;
  a { padding: 8px 16px; border: 1px solid ${({ theme }) => theme.colors.gray700}; border-radius: ${({ theme }) => theme.radius.pill};
    text-decoration: none; font-size: .95rem; }
  a:hover { border-color: ${({ theme }) => theme.colors.yellow}; color: ${({ theme }) => theme.colors.yellow}; }
`;

export default function CategoryNav({ categories }) {
  return (
    <Nav aria-label="Categorias de serviços">
      {categories.map((c) => <a key={c.id} href={`#${c.id}`}>{c.title}</a>)}
    </Nav>
  );
}

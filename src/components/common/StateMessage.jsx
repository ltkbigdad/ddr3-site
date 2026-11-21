import { AlertTriangle, Inbox, Loader2 } from 'lucide-react';
import styled, { keyframes } from 'styled-components';

const spin = keyframes`to { transform: rotate(360deg); }`;
const Box = styled.div`
  display: flex; align-items: center; gap: 12px; padding: 20px; max-width: 68ch;
  border: 1px dashed ${({ theme, $type }) => ($type === 'error' ? theme.colors.danger : theme.colors.gray300)};
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme, $type }) => ($type === 'error' ? theme.colors.danger : 'inherit')};
  svg { flex: none; }
  .spin { animation: ${spin} 1s linear infinite; }
  p { margin: 0; }
`;

// type: 'loading' | 'error' | 'empty'
export default function StateMessage({ type = 'empty', children }) {
  const Icon = type === 'loading' ? Loader2 : type === 'error' ? AlertTriangle : Inbox;
  return (
    <Box $type={type} role={type === 'error' ? 'alert' : 'status'}>
      <Icon size={24} className={type === 'loading' ? 'spin' : undefined} aria-hidden="true" />
      <p>{children}</p>
    </Box>
  );
}

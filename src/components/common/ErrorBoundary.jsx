import { Component } from 'react';
import Button from './Button';

// Evita tela branca se um componente falhar.
export default class ErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error) { console.error('Erro na interface:', error); }
  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div style={{ padding: '64px 20px', maxWidth: 560, margin: '0 auto' }} role="alert">
        <h1>Algo deu errado</h1>
        <p>Não foi possível exibir esta página. Recarregue e tente de novo.</p>
        <Button onClick={() => window.location.reload()}>Recarregar a página</Button>
      </div>
    );
  }
}

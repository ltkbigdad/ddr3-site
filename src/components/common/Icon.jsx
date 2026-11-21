import * as Lucide from 'lucide-react';

// Resolve ícone pelo nome (para o conteúdo vir de config/banco). Fallback: Sparkles.
export default function Icon({ name, size = 24, ...rest }) {
  const Cmp = Lucide[name] || Lucide.Sparkles;
  return <Cmp size={size} aria-hidden="true" {...rest} />;
}

# DDR3 Soluctions - Site institucional

React + Vite + Styled Components + React Router. Status: **Etapa 1 (estrutura)**.

## Rodar localmente
```bash
npm install
cp .env.example .env.local
npm run dev
```
Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

## Estrutura
- `src/config/` - dados da empresa e WhatsApp (fonte única)
- `src/styles/` - tema (paleta) e estilos globais
- `src/components/{common,layout,...}` - componentes reutilizáveis
- `src/pages/` - uma pasta por página
- `src/routes/` - rotas (painel `/admin` com lazy loading)
- `public/assets/` - `logo-ddr3.svg` (logo original) e `images/` (fotos)
- `docs/PENDENCIAS.md` - o que falta você fornecer

## Fotos reais
Coloque os arquivos em `public/assets/images/`. Enquanto não houver foto, o componente `ImageSlot` mostra um espaço reservado identificado como "Foto de demonstração".

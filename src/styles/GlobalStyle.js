import { createGlobalStyle } from 'styled-components';

export default createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  html { scroll-padding-top: 72px; scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
  body {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 1rem;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.black};
    background: ${({ theme }) => theme.colors.white};
    overflow-x: hidden;
    overflow-wrap: break-word;
  }
  h1, h2, h3, h4 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 700;
    line-height: 1.15;
    margin: 0 0 .5em;
    letter-spacing: .01em;
  }
  h1 { font-size: clamp(2.2rem, 6vw, 4rem); }
  h2 { font-size: clamp(1.7rem, 4vw, 2.6rem); }
  h3 { font-size: 1.35rem; }
  p { margin: 0 0 1em; max-width: 68ch; }
  img, svg { max-width: 100%; display: block; }
  a { color: inherit; }
  ul { margin: 0; padding: 0; list-style: none; }
  button { font: inherit; cursor: pointer; }

  :focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.yellow};
    outline-offset: 2px;
  }

  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;

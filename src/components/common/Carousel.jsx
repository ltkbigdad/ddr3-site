import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import styled from 'styled-components';

const Box = styled.div`
  position: relative;
  aspect-ratio: ${({ $ratio }) => $ratio};
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.gray700};
`;

const Slide = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition: opacity .6s;
`;

const Caption = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 40px 16px 14px;
  background: linear-gradient(transparent, rgba(0, 0, 0, .7) 40%, rgba(0, 0, 0, .9));
  color: ${({ theme }) => theme.colors.white};
  strong {
    display: block;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: clamp(1.1rem, 2.5vw, 1.6rem);
    line-height: 1.2;
  }
  span { display: block; font-size: clamp(.8rem, 1.8vw, .95rem); line-height: 1.4; }
`;

const Controls = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  display: flex;
  gap: 6px;
`;

const Control = styled.button`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, .65);
  color: ${({ theme }) => theme.colors.white};
`;

export default function Carousel({ slides, ratio = '16 / 9', interval = 5000 }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const total = slides.length;
  const current = slides[index];
  const go = (step) => setIndex((i) => (i + step + total) % total);

  useEffect(() => {
    if (!playing || total < 2) return undefined;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % total), interval);
    return () => clearTimeout(timer);
  }, [index, playing, total, interval]);

  return (
    <Box $ratio={ratio} role="region" aria-roledescription="carrossel" aria-label="Fotos da DDR3">
      {slides.map((slide, i) => (
        <Slide
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          $active={i === index}
          aria-hidden={i !== index}
        />
      ))}
      {(current.title || current.subtitle) && (
        <Caption>
          {current.title && <strong>{current.title}</strong>}
          {current.subtitle && <span>{current.subtitle}</span>}
        </Caption>
      )}
      {total > 1 && (
        <Controls>
          <Control type="button" onClick={() => go(-1)} aria-label="Foto anterior">
            <ChevronLeft aria-hidden="true" />
          </Control>
          <Control type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pausar carrossel' : 'Iniciar carrossel'}>
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </Control>
          <Control type="button" onClick={() => go(1)} aria-label="Próxima foto">
            <ChevronRight aria-hidden="true" />
          </Control>
        </Controls>
      )}
    </Box>
  );
}
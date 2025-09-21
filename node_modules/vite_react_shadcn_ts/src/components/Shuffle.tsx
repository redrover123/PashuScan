import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useInView } from 'react-intersection-observer';

gsap.registerPlugin(ScrollTrigger);

interface ShuffleProps {
  text: string;
  shuffleDirection?: 'left' | 'right';
  duration?: number;
  animationMode?: 'evenodd' | 'random';
  shuffleTimes?: number;
  ease?: string;
  stagger?: number;
  threshold?: number;
  triggerOnce?: boolean;
  triggerOnHover?: boolean;
  respectReducedMotion?: boolean;
}

const Shuffle: React.FC<ShuffleProps> = ({
  text,
  shuffleDirection = 'right',
  duration = 0.35,
  animationMode = 'evenodd',
  shuffleTimes = 1,
  ease = 'power3.out',
  stagger = 0.03,
  threshold = 0.1,
  triggerOnce = true,
  triggerOnHover = true,
  respectReducedMotion = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView({
    threshold,
    triggerOnce,
  });

  const chars = text.split('');

  const shuffleText = () => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll('.char');
    elements.forEach((element, index) => {
      const direction = shuffleDirection === 'right' ? 1 : -1;
      const isEven = index % 2 === 0;
      const offset = animationMode === 'evenodd' ? (isEven ? 1 : -1) : Math.random() > 0.5 ? 1 : -1;

      gsap.fromTo(
        element,
        {
          opacity: 0,
          x: 20 * direction * offset,
        },
        {
          opacity: 1,
          x: 0,
          duration,
          ease,
          delay: index * stagger,
          repeat: shuffleTimes - 1,
        }
      );
    });
  };

  useEffect(() => {
    if (inView) {
      shuffleText();
    }
  }, [inView]);

  useEffect(() => {
    if (triggerOnHover && containerRef.current) {
      const container = containerRef.current;
      container.addEventListener('mouseenter', shuffleText);
      return () => container.removeEventListener('mouseenter', shuffleText);
    }
  }, []);

  if (respectReducedMotion && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return <div className="inline-block">{text}</div>;
  }

  return (
    <div ref={ref}>
      <div ref={containerRef} className="inline-block">
        {chars.map((char, index) => (
          <span key={index} className="char inline-block">
            {char}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Shuffle;
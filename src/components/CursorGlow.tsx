import React, { useEffect, useState } from 'react';

export const CursorGlow: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target && target.closest('a, button, input, textarea, .glass-card, .clickable')) {
        setExpanded(true);
      } else {
        setExpanded(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseEnter);
    };
  }, []);

  return (
    <div
      className={`fixed pointer-events-none rounded-full transform -translate-x-1/2 -translate-y-1/2 z-50 transition-all duration-150 ease-out hidden md:block ${
        expanded
          ? 'w-[450px] h-[450px] bg-radial from-[#7C3AED]/25 via-transparent to-transparent blur-3xl'
          : 'w-[300px] h-[300px] bg-radial from-[#7C3AED]/15 via-transparent to-transparent blur-2xl'
      }`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    />
  );
};

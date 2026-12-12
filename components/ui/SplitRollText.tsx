'use client';

import React from 'react';

interface SplitRollTextProps {
  text: string;
  className?: string;
}

export function SplitRollText({ text, className = '' }: SplitRollTextProps) {
  return (
    <span className={`inline-flex items-center ${className}`} aria-label={text}>
      {/* One real text copy: the second copy is drawn by CSS from data-char. */}
      <span aria-hidden="true" className="vv-roll">
        {text.split('').map((char, index) => {
          const value = char === ' ' ? '\u00A0' : char;
          return (
            <span
              key={index}
              className="vv-roll-char"
              data-char={value}
              style={{ '--i': index } as React.CSSProperties}
            >
              <span>{value}</span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

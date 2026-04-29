import React from 'react';

/**
 * Parses a string containing **bold** markers and returns
 * React nodes with <strong> elements for bolded segments.
 */
export const renderBoldText = (text: string): React.ReactNode => {
  const parts = text.split(/\*\*(.*?)\*\*/g);

  if (parts.length === 1) {
    return text;
  }

  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return <strong key={index}>{part}</strong>;
    }
    return part || null;
  });
};

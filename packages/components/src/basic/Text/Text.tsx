import React from 'react';

export interface TextProps {
  content?: string;
  fontSize?: number;
  color?: string;
  align?: 'left' | 'center' | 'right';
}

export const TextComponent: React.FC<TextProps> = ({
  content = '这是一段文本',
  fontSize = 14,
  color = '#262626',
  align = 'left',
}) => {
  const style: React.CSSProperties = {
    fontSize: `${fontSize}px`,
    color,
    textAlign: align,
    lineHeight: 1.5,
  };

  return <span style={style}>{content}</span>;
};

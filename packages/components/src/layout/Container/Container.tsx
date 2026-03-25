import React from 'react';

export interface ContainerProps {
  padding?: number;
  backgroundColor?: string;
  borderRadius?: number;
  children?: React.ReactNode;
}

export const ContainerComponent: React.FC<ContainerProps> = ({
  padding = 16,
  backgroundColor = '#ffffff',
  borderRadius = 4,
  children,
}) => {
  const style: React.CSSProperties = {
    padding: `${padding}px`,
    backgroundColor,
    borderRadius: `${borderRadius}px`,
    border: '1px solid #e8e8e8',
    minHeight: '100px',
  };

  return <div style={style}>{children}</div>;
};

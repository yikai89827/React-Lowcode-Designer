import React from 'react';

export interface ButtonProps {
  text?: string;
  type?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

export const ButtonComponent: React.FC<ButtonProps> = ({
  text = '按钮',
  type = 'default',
  size = 'medium',
  disabled = false,
  onClick,
}) => {
  const baseStyle: React.CSSProperties = {
    padding: size === 'small' ? '4px 12px' : size === 'large' ? '12px 24px' : '8px 16px',
    fontSize: size === 'small' ? '12px' : size === 'large' ? '16px' : '14px',
    border: '1px solid transparent',
    borderRadius: '4px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    transition: 'all 0.2s',
  };

  const typeStyles: Record<string, React.CSSProperties> = {
    default: {
      backgroundColor: '#fff',
      borderColor: '#d9d9d9',
      color: '#262626',
    },
    primary: {
      backgroundColor: '#1890ff',
      borderColor: '#1890ff',
      color: '#fff',
    },
    success: {
      backgroundColor: '#52c41a',
      borderColor: '#52c41a',
      color: '#fff',
    },
    warning: {
      backgroundColor: '#faad14',
      borderColor: '#faad14',
      color: '#fff',
    },
    danger: {
      backgroundColor: '#ff4d4f',
      borderColor: '#ff4d4f',
      color: '#fff',
    },
  };

  const style = { ...baseStyle, ...typeStyles[type] };

  return (
    <button style={style} disabled={disabled} onClick={onClick}>
      {text}
    </button>
  );
};

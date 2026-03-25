import React, { createContext, useContext, ReactNode } from 'react';

interface DesignerContextValue {
  mode: 'design' | 'preview';
  setMode: (mode: 'design' | 'preview') => void;
}

const DesignerContext = createContext<DesignerContextValue | null>(null);

export interface DesignerProviderProps {
  children: ReactNode;
}

export const DesignerProvider: React.FC<DesignerProviderProps> = ({
  children,
}) => {
  const [mode, setMode] = React.useState<'design' | 'preview'>('design');

  const value = React.useMemo(
    () => ({
      mode,
      setMode,
    }),
    [mode]
  );

  return (
    <DesignerContext.Provider value={value}>
      {children}
    </DesignerContext.Provider>
  );
};

export const useDesigner = (): DesignerContextValue => {
  const context = useContext(DesignerContext);
  if (!context) {
    throw new Error('useDesigner must be used within DesignerProvider');
  }
  return context;
};

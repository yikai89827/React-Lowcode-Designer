import React, { createContext, useContext } from 'react';
import { PageSchema } from '@lowcode-designer/core';

export interface RendererContextValue {
  schema: PageSchema;
  variables: Record<string, any>;
  setVariable: (name: string, value: any) => void;
  getVariable: (name: string) => any;
  onEvent?: (eventName: string, payload: any) => void;
}

const RendererContext = createContext<RendererContextValue | null>(null);

export const RendererProvider: React.FC<{
  value: RendererContextValue;
  children: React.ReactNode;
}> = ({ value, children }) => {
  return (
    <RendererContext.Provider value={value}>
      {children}
    </RendererContext.Provider>
  );
};

export const useRendererContext = (): RendererContextValue => {
  const context = useContext(RendererContext);
  if (!context) {
    throw new Error('useRendererContext must be used within RendererProvider');
  }
  return context;
};

export { RendererContext };

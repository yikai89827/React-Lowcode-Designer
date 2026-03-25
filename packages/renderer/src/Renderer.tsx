import React from 'react';
import { PageSchema, ComponentNode, useComponentStore } from '@lowcode-designer/core';
import { RendererContext } from './context';
import { ComponentRender } from './ComponentRender';

export interface RendererProps {
  schema: PageSchema;
  variables?: Record<string, any>;
  onEvent?: (eventName: string, payload: any) => void;
}

export const Renderer: React.FC<RendererProps> = ({
  schema,
  variables = {},
  onEvent,
}) => {
  const [localVariables, setLocalVariables] = React.useState(variables);

  const contextValue = React.useMemo(
    () => ({
      schema,
      variables: localVariables,
      setVariable: (name: string, value: any) => {
        setLocalVariables(prev => ({ ...prev, [name]: value }));
      },
      getVariable: (name: string) => localVariables[name],
      onEvent,
    }),
    [schema, localVariables, onEvent]
  );

  return (
    <RendererContext.Provider value={contextValue}>
      <div className="lowcode-renderer" style={{ width: '100%', height: '100%' }}>
        {schema.components.map(component => (
          <ComponentRender key={component.id} node={component} />
        ))}
      </div>
    </RendererContext.Provider>
  );
};

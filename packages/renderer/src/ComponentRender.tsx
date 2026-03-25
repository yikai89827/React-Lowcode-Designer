import React from 'react';
import { ComponentNode, useComponentStore } from '@lowcode-designer/core';
import { useRendererContext } from './context';

interface ComponentRenderProps {
  node: ComponentNode;
}

export const ComponentRender: React.FC<ComponentRenderProps> = ({ node }) => {
  const { getComponentMeta } = useComponentStore();
  const context = useRendererContext();

  const meta = getComponentMeta(node.type);

  if (!meta) {
    console.warn(`Component type "${node.type}" not found in registry`);
    return null;
  }

  const Component = meta.component;

  if (!Component) {
    console.warn(`Component "${node.type}" has no render component`);
    return null;
  }

  const processedProps = processProps(node.props, context.variables);

  const style = processStyle(node.style);

  const handleEvent = (eventName: string, ...args: any[]) => {
    const eventBinding = node.events?.find(e => e.eventName === eventName);
    if (eventBinding) {
      eventBinding.actions.forEach(action => {
        executeAction(action, context);
      });
    }
  };

  const eventHandlers: Record<string, Function> = {};
  meta.events.forEach(event => {
    eventHandlers[event.name] = (...args: any[]) => handleEvent(event.name, ...args);
  });

  return (
    <div style={style}>
      <Component {...processedProps} {...eventHandlers}>
        {node.children?.map(child => (
          <ComponentRender key={child.id} node={child} />
        ))}
      </Component>
    </div>
  );
};

function processProps(props: Record<string, any>, variables: Record<string, any>): Record<string, any> {
  const processed: Record<string, any> = {};

  for (const [key, value] of Object.entries(props)) {
    if (value && typeof value === 'object') {
      if (value.type === 'variable') {
        processed[key] = variables[value.variableId];
      } else if (value.type === 'expression') {
        try {
          const fn = new Function('variables', `return ${value.value}`);
          processed[key] = fn(variables);
        } catch (e) {
          console.error('Expression evaluation error:', e);
          processed[key] = value.value;
        }
      } else {
        processed[key] = value;
      }
    } else {
      processed[key] = value;
    }
  }

  return processed;
}

function processStyle(style: any): React.CSSProperties {
  if (!style) return {};

  const processed: React.CSSProperties = {};

  for (const [key, value] of Object.entries(style)) {
    if (value === undefined || value === null) continue;

    if (typeof value === 'object' && 'value' in value && 'unit' in value) {
      processed[key as keyof React.CSSProperties] = `${value.value}${value.unit}`;
    } else {
      processed[key as keyof React.CSSProperties] = value as any;
    }
  }

  return processed;
}

function executeAction(action: any, context: any) {
  switch (action.type) {
    case 'setState':
      if (action.config.variable && action.config.value !== undefined) {
        context.setVariable(action.config.variable, action.config.value);
      }
      break;
    case 'navigate':
      if (action.config.url) {
        if (action.config.target === '_blank') {
          window.open(action.config.url, '_blank');
        } else {
          window.location.href = action.config.url;
        }
      }
      break;
    default:
      context.onEvent?.(action.type, action.config);
  }
}

import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { useSchemaStore, findComponentById } from '@lowcode-designer/core';
import { CanvasNode } from './CanvasNode';
import styles from './Canvas.module.css';

export const Canvas: React.FC = () => {
  const { schema, selectedIds, selectComponent } = useSchemaStore();
  const { isOver, setNodeRef } = useDroppable({
    id: 'canvas',
  });

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      selectComponent('', false);
    }
  };

  return (
    <div
      ref={setNodeRef}
      className={`${styles.canvas} ${isOver ? styles.dragOver : ''}`}
      onClick={handleCanvasClick}
      style={{
        width: schema.metadata.canvas.width,
        height: schema.metadata.canvas.height,
        backgroundColor: schema.metadata.canvas.backgroundColor || '#f5f5f5',
      }}
    >
      {schema.components.map(component => (
        <CanvasNode
          key={component.id}
          node={component}
          isSelected={selectedIds.includes(component.id)}
          onSelect={() => selectComponent(component.id)}
        />
      ))}
    </div>
  );
};

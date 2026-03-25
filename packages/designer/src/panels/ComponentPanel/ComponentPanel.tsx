import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { useComponentStore, ComponentMeta } from '@lowcode-designer/core';
import styles from './ComponentPanel.module.css';

interface DraggableComponentProps {
  meta: ComponentMeta;
}

const DraggableComponent: React.FC<DraggableComponentProps> = ({ meta }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `component-${meta.type}`,
    data: {
      type: meta.type,
      componentData: meta,
    },
  });

  return (
    <div
      ref={setNodeRef}
      className={`${styles.componentItem} ${isDragging ? styles.dragging : ''}`}
      {...attributes}
      {...listeners}
    >
      <div className={styles.componentIcon}>{meta.icon || '📦'}</div>
      <div className={styles.componentName}>{meta.name}</div>
    </div>
  );
};

export const ComponentPanel: React.FC = () => {
  const { categories, getComponentsByCategory, registry } = useComponentStore();

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h3>组件库</h3>
      </div>
      <div className={styles.content}>
        {categories.map(category => (
          <div key={category} className={styles.category}>
            <div className={styles.categoryTitle}>{category}</div>
            <div className={styles.componentList}>
              {getComponentsByCategory(category).map(meta => (
                <DraggableComponent key={meta.type} meta={meta} />
              ))}
            </div>
          </div>
        ))}
        {categories.length === 0 && (
          <div className={styles.empty}>暂无组件</div>
        )}
      </div>
    </div>
  );
};

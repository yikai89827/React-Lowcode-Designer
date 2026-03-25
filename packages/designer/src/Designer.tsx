import React from 'react';
import { DndContext, DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { Canvas } from './canvas';
import { ComponentPanel } from './panels/ComponentPanel';
import { PropertyPanel } from './panels/PropertyPanel';
import { OutlinePanel } from './panels/OutlinePanel';
import { Toolbar } from './toolbar';
import { DesignerProvider } from './context';
import { useSchemaStore, generateId } from '@lowcode-designer/core';
import styles from './styles/Designer.module.css';

export interface DesignerProps {
  onSave?: (schema: any) => void;
  onPreview?: () => void;
  onExport?: () => void;
  onImport?: (schema: any) => void;
}

export const Designer: React.FC<DesignerProps> = ({
  onSave,
  onPreview,
  onExport,
  onImport,
}) => {
  const { setIsDragging, setDragItem, addComponent } = useSchemaStore();

  const handleDragStart = (event: DragStartEvent) => {
    setIsDragging(true);
    setDragItem({
      type: event.active.data.current?.type || 'unknown',
      data: event.active.data.current,
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setIsDragging(false);
    setDragItem(null);

    const { active, over } = event;

    if (over) {
      const componentType = active.data.current?.type;
      const componentData = active.data.current?.componentData;

      if (componentType) {
        const newComponent = {
          id: generateId(),
          type: componentType,
          name: componentData?.name || componentType,
          props: { ...componentData?.defaultProps },
          style: { ...componentData?.defaultStyle },
          children: [],
        };

        const parentId = over.id === 'canvas' ? undefined : (over.id as string);
        addComponent(newComponent, parentId);
      }
    }
  };

  return (
    <DesignerProvider>
      <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className={styles.designer}>
          <div className={styles.toolbar}>
            <Toolbar
              onSave={onSave}
              onPreview={onPreview}
              onExport={onExport}
              onImport={onImport}
            />
          </div>
          <div className={styles.workspace}>
            <div className={styles.leftPanel}>
              <ComponentPanel />
            </div>
            <div className={styles.centerPanel}>
              <Canvas />
            </div>
            <div className={styles.rightPanel}>
              <PropertyPanel />
            </div>
          </div>
          <div className={styles.bottomPanel}>
            <OutlinePanel />
          </div>
        </div>
      </DndContext>
    </DesignerProvider>
  );
};

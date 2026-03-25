import React from 'react';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { ComponentNode, useComponentStore } from '@lowcode-designer/core';
import styles from './CanvasNode.module.css';

interface CanvasNodeProps {
  node: ComponentNode;
  isSelected: boolean;
  onSelect: () => void;
}

export const CanvasNode: React.FC<CanvasNodeProps> = ({
  node,
  isSelected,
  onSelect,
}) => {
  const { getComponentMeta } = useComponentStore();
  const meta = getComponentMeta(node.type);

  const { attributes, listeners, setNodeRef: setDragRef, isDragging } = useDraggable({
    id: node.id,
    data: {
      type: node.type,
      node,
    },
  });

  const { isOver, setNodeRef: setDropRef } = useDroppable({
    id: node.id,
    data: {
      type: 'container',
      node,
    },
  });

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect();
  };

  const nodeStyle: React.CSSProperties = {
    position: node.style.position || 'absolute',
    left: node.style.left,
    top: node.style.top,
    width: node.style.width,
    height: node.style.height,
    backgroundColor: node.style.backgroundColor,
    border: node.style.border,
    padding: node.style.padding,
    margin: node.style.margin,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={el => {
        setDragRef(el);
        setDropRef(el);
      }}
      className={`${styles.node} ${isSelected ? styles.selected : ''} ${
        isOver ? styles.dragOver : ''
      }`}
      style={nodeStyle}
      onClick={handleClick}
      {...attributes}
      {...listeners}
    >
      <div className={styles.nodeHeader}>
        {meta?.name || node.type}
      </div>
      <div className={styles.nodeContent}>
        {node.children?.map(child => (
          <CanvasNode
            key={child.id}
            node={child}
            isSelected={false}
            onSelect={() => {}}
          />
        ))}
      </div>
      {isSelected && (
        <>
          <div className={`${styles.resizeHandle} ${styles.resizeHandleN}`} />
          <div className={`${styles.resizeHandle} ${styles.resizeHandleE}`} />
          <div className={`${styles.resizeHandle} ${styles.resizeHandleS}`} />
          <div className={`${styles.resizeHandle} ${styles.resizeHandleW}`} />
          <div className={`${styles.resizeHandle} ${styles.resizeHandleNE}`} />
          <div className={`${styles.resizeHandle} ${styles.resizeHandleNW}`} />
          <div className={`${styles.resizeHandle} ${styles.resizeHandleSE}`} />
          <div className={`${styles.resizeHandle} ${styles.resizeHandleSW}`} />
        </>
      )}
    </div>
  );
};

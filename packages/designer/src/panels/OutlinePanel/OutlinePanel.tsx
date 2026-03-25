import React from 'react';
import {
  useSchemaStore,
  useComponentStore,
  selectSelectedIds,
} from '@lowcode-designer/core';
import styles from './OutlinePanel.module.css';

interface TreeNodeProps {
  node: any;
  depth: number;
  selectedIds: string[];
  onSelect: (id: string) => void;
}

const TreeNode: React.FC<TreeNodeProps> = ({
  node,
  depth,
  selectedIds,
  onSelect,
}) => {
  const { getComponentMeta } = useComponentStore();
  const meta = getComponentMeta(node.type);
  const isSelected = selectedIds.includes(node.id);

  return (
    <div className={styles.treeNode}>
      <div
        className={`${styles.treeItem} ${isSelected ? styles.selected : ''}`}
        style={{ paddingLeft: depth * 16 + 8 }}
        onClick={() => onSelect(node.id)}
      >
        <span className={styles.treeIcon}>{meta?.icon || '📦'}</span>
        <span className={styles.treeLabel}>{node.name || meta?.name || node.type}</span>
      </div>
      {node.children?.map((child: any) => (
        <TreeNode
          key={child.id}
          node={child}
          depth={depth + 1}
          selectedIds={selectedIds}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

export const OutlinePanel: React.FC = () => {
  const schema = useSchemaStore(state => state.schema);
  const selectedIds = useSchemaStore(selectSelectedIds);
  const selectComponent = useSchemaStore(state => state.selectComponent);

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h3>大纲树</h3>
      </div>
      <div className={styles.content}>
        {schema.components.length === 0 ? (
          <div className={styles.empty}>暂无组件</div>
        ) : (
          <div className={styles.tree}>
            {schema.components.map(node => (
              <TreeNode
                key={node.id}
                node={node}
                depth={0}
                selectedIds={selectedIds}
                onSelect={id => selectComponent(id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

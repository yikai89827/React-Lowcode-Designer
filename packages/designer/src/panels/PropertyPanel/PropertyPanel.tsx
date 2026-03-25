import React from 'react';
import {
  useSchemaStore,
  useComponentStore,
  selectSelectedIds,
  findComponentById,
} from '@lowcode-designer/core';
import styles from './PropertyPanel.module.css';

export const PropertyPanel: React.FC = () => {
  const selectedIds = useSchemaStore(selectSelectedIds);
  const schema = useSchemaStore(state => state.schema);
  const { getComponentMeta } = useComponentStore();
  const updateComponent = useSchemaStore(state => state.updateComponent);

  const selectedId = selectedIds[0];
  const selectedComponent = selectedId
    ? findComponentById(schema, selectedId)
    : null;
  const meta = selectedComponent
    ? getComponentMeta(selectedComponent.type)
    : null;

  if (!selectedComponent) {
    return (
      <div className={styles.panel}>
        <div className={styles.header}>
          <h3>属性配置</h3>
        </div>
        <div className={styles.empty}>请选择一个组件</div>
      </div>
    );
  }

  const handlePropChange = (propName: string, value: any) => {
    updateComponent(selectedComponent.id, {
      props: {
        ...selectedComponent.props,
        [propName]: value,
      },
    });
  };

  const handleStyleChange = (styleName: string, value: any) => {
    updateComponent(selectedComponent.id, {
      style: {
        ...selectedComponent.style,
        [styleName]: value,
      },
    });
  };

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h3>属性配置</h3>
        <div className={styles.componentName}>
          {meta?.name || selectedComponent.type}
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.section}>
          <h4>基础属性</h4>
          {meta?.props.map(prop => (
            <div key={prop.name} className={styles.propItem}>
              <label className={styles.propLabel}>{prop.title}</label>
              <input
                type="text"
                className={styles.propInput}
                value={selectedComponent.props[prop.name] ?? prop.defaultValue ?? ''}
                onChange={e => handlePropChange(prop.name, e.target.value)}
              />
            </div>
          ))}
        </div>

        <div className={styles.section}>
          <h4>样式</h4>
          <div className={styles.propItem}>
            <label className={styles.propLabel}>宽度</label>
            <input
              type="text"
              className={styles.propInput}
              value={selectedComponent.style.width || ''}
              onChange={e => handleStyleChange('width', e.target.value)}
            />
          </div>
          <div className={styles.propItem}>
            <label className={styles.propLabel}>高度</label>
            <input
              type="text"
              className={styles.propInput}
              value={selectedComponent.style.height || ''}
              onChange={e => handleStyleChange('height', e.target.value)}
            />
          </div>
          <div className={styles.propItem}>
            <label className={styles.propLabel}>背景色</label>
            <input
              type="color"
              className={styles.propInput}
              value={selectedComponent.style.backgroundColor || '#ffffff'}
              onChange={e => handleStyleChange('backgroundColor', e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

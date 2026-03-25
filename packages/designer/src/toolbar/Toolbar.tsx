import React from 'react';
import { useSchemaStore, selectSchema } from '@lowcode-designer/core';
import { useDesigner } from '../context';
import styles from './Toolbar.module.css';

export interface ToolbarProps {
  onSave?: (schema: any) => void;
  onPreview?: () => void;
  onExport?: () => void;
  onImport?: (schema: any) => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  onSave,
  onPreview,
  onExport,
  onImport,
}) => {
  const schema = useSchemaStore(selectSchema);
  const { mode, setMode } = useDesigner();

  const handleSave = () => {
    onSave?.(schema);
  };

  const handleExport = () => {
    const json = JSON.stringify(schema, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${schema.name || 'schema'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onExport?.();
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = e => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = event => {
          try {
            const schema = JSON.parse(event.target?.result as string);
            onImport?.(schema);
          } catch (error) {
            console.error('Failed to import schema:', error);
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  return (
    <div className={styles.toolbar}>
      <div className={styles.left}>
        <span className={styles.title}>React Lowcode Designer</span>
      </div>
      <div className={styles.center}>
        <button
          className={`${styles.modeButton} ${mode === 'design' ? styles.active : ''}`}
          onClick={() => setMode('design')}
        >
          设计
        </button>
        <button
          className={`${styles.modeButton} ${mode === 'preview' ? styles.active : ''}`}
          onClick={() => setMode('preview')}
        >
          预览
        </button>
      </div>
      <div className={styles.right}>
        <button className={styles.button} onClick={handleImport}>
          导入
        </button>
        <button className={styles.button} onClick={handleExport}>
          导出
        </button>
        <button className={styles.button} onClick={handleSave}>
          保存
        </button>
      </div>
    </div>
  );
};

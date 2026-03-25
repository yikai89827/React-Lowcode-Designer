import React, { useEffect } from 'react';
import { Designer } from '@lowcode-designer/designer';
import { registerBuiltinComponents } from '@lowcode-designer/components';

function App() {
  useEffect(() => {
    registerBuiltinComponents();
  }, []);

  const handleSave = (schema: any) => {
    console.log('保存 Schema:', schema);
    localStorage.setItem('lowcode-schema', JSON.stringify(schema));
  };

  const handlePreview = () => {
    console.log('预览模式');
  };

  const handleExport = () => {
    console.log('导出 Schema');
  };

  const handleImport = (schema: any) => {
    console.log('导入 Schema:', schema);
  };

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Designer
        onSave={handleSave}
        onPreview={handlePreview}
        onExport={handleExport}
        onImport={handleImport}
      />
    </div>
  );
}

export default App;

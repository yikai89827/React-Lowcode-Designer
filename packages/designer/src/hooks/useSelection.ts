import { useSchemaStore, selectSelectedIds } from '@lowcode-designer/core';

export const useSelection = () => {
  const selectedIds = useSchemaStore(selectSelectedIds);
  const selectComponent = useSchemaStore(state => state.selectComponent);
  const clearSelection = useSchemaStore(state => state.clearSelection);

  return {
    selectedIds,
    selectComponent,
    clearSelection,
    hasSelection: selectedIds.length > 0,
    selectedCount: selectedIds.length,
  };
};

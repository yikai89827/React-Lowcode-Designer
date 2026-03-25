import { useRendererContext } from '../context';

export const useRenderer = () => {
  const context = useRendererContext();

  return {
    schema: context.schema,
    variables: context.variables,
    setVariable: context.setVariable,
    getVariable: context.getVariable,
  };
};

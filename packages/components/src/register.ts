import { useComponentStore, ComponentMeta } from '@lowcode-designer/core';
import { ButtonMeta, ButtonComponent } from './basic/Button';
import { TextMeta, TextComponent } from './basic/Text';
import { ContainerMeta, ContainerComponent } from './layout/Container';

export const builtinComponents: ComponentMeta[] = [
  ButtonMeta,
  TextMeta,
  ContainerMeta,
];

export const registerBuiltinComponents = () => {
  const { registerComponent } = useComponentStore.getState();

  builtinComponents.forEach(meta => {
    registerComponent(meta);
  });
};

export { ButtonMeta, ButtonComponent } from './basic/Button';
export { TextMeta, TextComponent } from './basic/Text';
export { ContainerMeta, ContainerComponent } from './layout/Container';

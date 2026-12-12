import { fn } from "storybook/test";
import preview from "../../.storybook/preview.ts";
import { Button } from "../Button/index.tsx";
import { Menu } from "./index.tsx";

const meta = preview.meta({
  component: Menu,
  subcomponents: { "Menu.Trigger": Menu.Trigger, "Menu.Item": Menu.Item },
  args: {
    children: (
      <>
        <Menu.Item onAction={fn()}>編集</Menu.Item>
        <Menu.Item onAction={fn()}>複製</Menu.Item>
        <Menu.Item variant="danger" onAction={fn()}>
          削除
        </Menu.Item>
      </>
    ),
  },
  render: (args) => (
    <Menu.Trigger defaultOpen>
      <Button variant="ghost" size="small" aria-label="操作">
        ⋯
      </Button>
      <Menu {...args} />
    </Menu.Trigger>
  ),
});

export const Default = meta.story();

export const WithDisabledItem = meta.story({
  args: {
    children: (
      <>
        <Menu.Item onAction={fn()}>編集</Menu.Item>
        <Menu.Item variant="danger" isDisabled>
          削除
        </Menu.Item>
      </>
    ),
  },
});

import preview from "../../.storybook/preview.ts";
import { Spinner } from "./index.tsx";

const meta = preview.meta({
  component: Spinner,
});

export const Medium = meta.story();

export const Small = meta.story({ args: { size: "small" } });

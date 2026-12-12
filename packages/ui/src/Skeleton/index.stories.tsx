import preview from "../../.storybook/preview.ts";
import { Skeleton } from "./index.tsx";

const meta = preview.meta({
  component: Skeleton,
});

export const Default = meta.story();

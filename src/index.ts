import { beforeInit, beforeUpdate, afterUpdate } from "./plugin";
import type { ExtendedPlugin } from "./types";
export * from "./types";

const ChartPluginStacked100: Required<
  Pick<ExtendedPlugin, "id" | "beforeInit" | "beforeUpdate" | "afterUpdate">
> = {
  id: "stacked100",
  beforeInit,
  beforeUpdate,
  afterUpdate,
};

export default ChartPluginStacked100;

import { QuartzTransformerPlugin } from '@quartz-community/types';

interface Options {
    markdownLinkResolution: "absolute" | "shortest" | "relative";
}
declare const Mindmap: QuartzTransformerPlugin<Partial<Options>>;

export { Mindmap as M, type Options as O };

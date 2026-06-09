import { QuartzComponent } from '@quartz-community/types';

interface LocalMindmapConfig {
    colorFreezeLevel: number;
    duration: number;
    maxWidth: number;
    initialExpandLevel: number;
    zoom: boolean;
    pan: boolean;
    spacingHorizontal: number;
    spacingVertical: number;
    lineWidth?: number;
    nodeMinHeight?: number;
    paddingX?: number;
    fitRatio?: number;
    scrollForPan: boolean;
    zoomInIcon: boolean;
    zoomOutIcon: boolean;
    resetIcon: boolean;
    recurseIcon: boolean;
    showMindmapOnAllPages?: boolean;
}
interface GlobalMindmapConfig extends LocalMindmapConfig {
    expandIcon: boolean;
    closeIcon: boolean;
}
interface MindmapOptions {
    mode: "view" | "button" | "global";
    title?: string;
    localOptions: Partial<LocalMindmapConfig> | undefined;
    globalOptions: Partial<GlobalMindmapConfig> | undefined;
}
declare const _default: (opts?: Partial<MindmapOptions>) => QuartzComponent;

export { _default as Mindmap };

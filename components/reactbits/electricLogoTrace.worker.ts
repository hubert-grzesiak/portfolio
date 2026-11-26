import { traceCoverage } from './electricLogoTrace';

self.onmessage = ({ data }: MessageEvent<{ data: Uint8ClampedArray<ArrayBuffer>; w: number; h: number }>) => {
  const shape = traceCoverage(data.data, data.w, data.h);
  self.postMessage(shape, { transfer: shape ? [shape.field.buffer as ArrayBuffer, shape.glow.buffer as ArrayBuffer] : [] });
};

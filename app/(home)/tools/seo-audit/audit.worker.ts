import { audit } from "./audit";
self.onmessage = ({ data }: MessageEvent<string>) => {
  try {
    self.postMessage(audit(data));
  } catch {
    self.postMessage(null);
  }
};

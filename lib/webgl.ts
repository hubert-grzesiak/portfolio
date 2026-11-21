// "WebGL2RenderingContext" in window is true even when no context can be created (blocklisted GPU,
// hardware acceleration off), and ogl's Renderer then throws, taking the whole page down. Probe once.
let cached: boolean | undefined;

export const hasWebGL2 = () => {
  if (cached === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    cached = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return cached;
};

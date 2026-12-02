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

export const warmProgram = (
  gl: WebGLRenderingContext | WebGL2RenderingContext,
  vertex: string,
  fragment: string,
  done: () => void,
) => {
  const ext = gl.getExtension("KHR_parallel_shader_compile");
  const program = ext && gl.createProgram();
  if (!ext || !program) {
    done();
    return () => {};
  }
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) continue;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  let raf = requestAnimationFrame(function poll() {
    if (!gl.getProgramParameter(program, ext.COMPLETION_STATUS_KHR)) {
      raf = requestAnimationFrame(poll);
      return;
    }
    raf = 0;
    gl.getProgramParameter(program, gl.LINK_STATUS);
    if (!gl.isContextLost()) done();
    gl.deleteProgram(program);
  });
  return () => {
    if (!raf) return;
    cancelAnimationFrame(raf);
    gl.deleteProgram(program);
  };
};

import { Geometry, Mesh, Program, Renderer, Transform } from "ogl";

// Coordinates use the full photographic plate, with the origin at top left.
const waterVertex = `#version 300 es
  in vec2 position;
  out vec2 uv;
  void main() {
    uv = position;
    gl_Position = vec4(position * vec2(2., -2.) + vec2(-1.,1.), 0., 1.);
  }
`;

const waterFragment = `#version 300 es
  precision highp float;
  uniform float t;
  uniform bool tall;
  uniform bool portrait;
  in vec2 uv;
  out vec4 pixel;

  // Fade sub-pixel waves before they turn into sparkling noise at the horizon.
  vec2 slope(vec2 p, vec2 k, float amplitude) {
    float phase = dot(p, k);
    float resolved = 1. - smoothstep(1.3, 3.14, fwidth(phase));
    return resolved * amplitude * normalize(k) * cos(phase - sqrt(9.81 * length(k)) * t);
  }
  void main() {
    float x = uv.x, y = uv.y;
    float horizon = tall ? .384 : portrait ? .368 : .461;
    float d = max(y - horizon, 0.);
    // Keep the sea stacks, bridge and nearer headland out of the wave field.
    float shore = tall
      ? max(.54 + .41 * exp(-16. * d), 1.52 * y - .23)
      : portrait ? max(.63 + .33 * exp(-13. * d), 1.58 * y - .38)
      : max(.55 + .38 * exp(-13. * d), 1.28 * y - .51);
    float coverage = smoothstep(shore, shore + .045, x) * smoothstep(.001, .04, d);
    float sun = tall ? .86 : portrait ? .91 : .895;
    vec2 p = vec2((x - sun) * (tall ? .62 : portrait ? .8 : 1.6), 1.) * 19. / (d + .17);
    // Break up the long rolling crests with shorter, crossing wind ripples.
    vec2 swell = slope(p, vec2(-.31,-1.2), .36) + slope(p, vec2(-.59,1.87), .26);
    vec2 q = p + .34 * swell;
    vec2 normal = swell + slope(q, vec2(.68, 3.8), .26) + slope(q, vec2(-1.65, 5.1), .20)
      + slope(q, vec2(3.2, 7.7), .15) + slope(q, vec2(-4.1, 9.7), .12)
      + slope(q, vec2(-2.6, -13.1), .09);
    float offset = (x - sun) / (.014 + .13 * d);
    vec2 reflected = vec2(offset + normal.x * 2.1, 3.6 * (normal.y - .3));
    float glitter = exp(-dot(reflected, reflected));
    float glow = exp(-offset * offset * .42);
    // Let the actual sea colour show in the troughs. Only light the crests.
    vec3 sky = mix(vec3(.60,.78,.85), vec3(1.,.65,.27), glow);
    float crest = smoothstep(.08,.84,normal.y);
    vec3 color = mix(vec3(.03,.13,.20), sky, crest);
    color = mix(color, vec3(1.,.98,.79), smoothstep(.06,.84,glitter));
    float alpha = coverage * (.19 * abs(normal.y) + .11 * crest + .68 * glitter);
    pixel = vec4(color * alpha, alpha);
  }
`;

const bladeVertex = `
  precision highp float;
  attribute vec2 position;
  attribute vec4 seed;
  uniform bool bay;
  uniform bool tall;
  uniform bool portrait;
  uniform float t;
  uniform float aspect;
  varying vec4 pigment;
  void main() {
    float h = position.y;
    float x = seed.x * (portrait ? .94 : .71) - .07;
    float edge = tall ? .54 + .34 * x : portrait ? .48 + .47 * x : .54 + .64 * x;
    if (bay) {
      x = seed.x * 1.07 - .07;
      edge = tall ? .44 + .21 * x : .35 + .53 * x;
    }
    float depth = seed.y;
    float y = mix(edge + .06, 1.06, depth);
    float length = (.045 + .13 * depth) * (.55 + .72 * seed.z) * (portrait ? .75 : 1.);
    float phase = 13. * x + 5. * y - 2.1 * t;
    float gust = sin(phase) * .16 + sin(phase * 1.8 + 4. * y) * .09
               + .045 * sin(35. * x - 5.2 * t + 5. * seed.w);
    // Each strip follows an arc of constant length. The base stays planted.
    float angle = .16 + .58 * seed.w + .54 * h + gust * h;
    vec2 direction = vec2(sin(angle), -cos(angle));
    float width = (.0007 + .0013 * depth) * (.45 + seed.z);
    bool ear = seed.w > .86 && h > .74;
    float taper = ear ? sin((h - .74) * 12.08) * 1.15 : (1. - h);
    vec2 normal = vec2(-direction.y, direction.x);
    vec2 offset = h * length * direction + normal * position.x * width * taper;
    vec2 point = vec2(x,y) + offset / vec2(aspect,1.);
    gl_Position = vec4(point * vec2(2.,-2.) + vec2(-1.,1.),0.,1.);
    float rim = smoothstep(.38, 1., h) * smoothstep(.37, .98, seed.z + .12 * gust);
    vec3 base = mix(vec3(.028,.079,.014), vec3(.36,.43,.075), seed.w * h);
    vec3 color = mix(base,vec3(1.,.66,.19),rim);
    if (ear) color = mix(vec3(.45,.24,.055), vec3(1.,.78,.41), seed.z);
    float alpha = smoothstep(.0,.32,h) * (.35 + .5 * seed.z);
    // Let the poppies in the foreground show through.
    float flowers = smoothstep(.045, .18, abs(point.x - (tall ? .75 : .435)));
    alpha *= mix(.24, 1., max(flowers, 1. - smoothstep(.76, .86, point.y)));
    pigment = vec4(color * alpha, alpha);
  }
`;

const bladeFragment = `
  precision mediump float;
  varying vec4 pigment;
  void main() { gl_FragColor = pigment; }
`;

export function createWind(canvas: HTMLCanvasElement, bay: boolean) {
  const options = {
    alpha: true,
    premultipliedAlpha: true,
    depth: false,
    antialias: true,
  };
  if (!canvas.getContext("webgl2", options)) return null;
  const renderer = new Renderer({ canvas, ...options });
  const { gl } = renderer;
  const scene = new Transform();
  const uniforms = {
    bay: { value: bay },
    t: { value: 0 },
    tall: { value: false },
    portrait: { value: false },
    aspect: { value: 1 },
  };
  const material = {
    uniforms,
    depthTest: false,
    cullFace: false as const,
    transparent: true,
  };
  const ocean = bay
    ? null
    : new Mesh(gl, {
        // The sea occupies only the lower right of all three crops.
        geometry: new Geometry(gl, {
          position: {
            size: 2,
            data: new Float32Array([0.5, 0.36, 1, 0.36, 0.5, 1, 1, 1]),
          },
        }),
        mode: gl.TRIANGLE_STRIP,
        program: new Program(gl, {
          ...material,
          vertex: waterVertex,
          fragment: waterFragment,
        }),
      });
  ocean?.setParent(scene);

  const strip = [];
  for (let i = 0; i <= 16; i++) strip.push(-1, i / 16, 1, i / 16);
  const blades = new Mesh(gl, {
    geometry: new Geometry(gl, {
      position: { size: 2, data: new Float32Array(strip) },
      seed: {
        size: 4,
        instanced: 1,
        data: Float32Array.from({ length: 4 * 2100 }, () => Math.random()),
      },
    }),
    mode: gl.TRIANGLE_STRIP,
    program: new Program(gl, {
      ...material,
      vertex: bladeVertex,
      fragment: bladeFragment,
    }),
  });
  blades.setParent(scene);

  const render = () =>
    renderer.render({ scene, sort: false, frustumCull: false });
  const resize = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.dpr = Math.min(window.devicePixelRatio, 2, 1920 / width);
    renderer.setSize(width, height);
    uniforms.aspect.value = width / height;
    uniforms.tall.value = matchMedia(
      bay ? "(max-aspect-ratio: 4/5)" : "(max-aspect-ratio: 2/3)",
    ).matches;
    uniforms.portrait.value = matchMedia("(max-aspect-ratio: 11/10)").matches;
    render();
  });
  resize.observe(canvas);

  let frame = 0;
  let last = 0;
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (now - last < 1000 / 40) return;
    uniforms.t.value += Math.min(now - last, 80) / 1000;
    last = now;
    render();
  }
  return {
    play() {
      last = performance.now();
      frame = requestAnimationFrame(draw);
    },
    pause() {
      cancelAnimationFrame(frame);
    },
    dispose() {
      resize.disconnect();
      for (const mesh of [ocean, blades]) {
        if (!mesh) continue;
        mesh.geometry.remove();
        mesh.program.remove();
      }
    },
  };
}

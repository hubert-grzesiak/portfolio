"use client"
import { useRef, useEffect } from 'react';
import { useInView } from "framer-motion";
import './Lightning.css';

const Lightning = ({ 
  hue = 230, 
  xOffset = 0, 
  speed = 1, 
  intensity = 1, 
  size = 1 
}) => {
  const canvasRef = useRef(null);
  const near = useInView(canvasRef, { once: true, margin: "500px 0px" });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !near || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const resizeCanvas = () => {
      // Ustawiamy rozdzielczość canvasu na rzeczywiste wymiary elementu
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };

    const vertexShaderSource = `
      attribute vec2 aPosition;
      void main() {
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    // ZMIANY W FRAGMENT SHADERZE:
    // 1. Dodano uniform 'uRotation'
    // 2. Dodano obrót UV w mainImage
    const fragmentShaderSource = `
      precision mediump float;
      uniform vec2 iResolution;
      uniform float iTime;
      uniform float uHue;
      uniform float uXOffset;
      uniform float uSpeed;
      uniform float uIntensity;
      uniform float uSize;
      uniform float uRotation; // <--- NOWY PARAMETR
      
      #define OCTAVE_COUNT 10

      vec3 hsv2rgb(vec3 c) {
          vec3 rgb = clamp(abs(mod(c.x * 6.0 + vec3(0.0,4.0,2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
          return c.z * mix(vec3(1.0), rgb, c.y);
      }

      float hash11(float p) {
          p = fract(p * .1031);
          p *= p + 33.33;
          p *= p + p;
          return fract(p);
      }

      float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * .1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
      }

      mat2 rotate2d(float theta) {
          float c = cos(theta);
          float s = sin(theta);
          return mat2(c, -s, s, c);
      }

      float noise(vec2 p) {
          vec2 ip = floor(p);
          vec2 fp = fract(p);
          float a = hash12(ip);
          float b = hash12(ip + vec2(1.0, 0.0));
          float c = hash12(ip + vec2(0.0, 1.0));
          float d = hash12(ip + vec2(1.0, 1.0));
          
          vec2 t = smoothstep(0.0, 1.0, fp);
          return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
      }

      float fbm(vec2 p) {
          float value = 0.0;
          float amplitude = 0.5;
          for (int i = 0; i < OCTAVE_COUNT; ++i) {
              value += amplitude * noise(p);
              p *= rotate2d(0.45);
              p *= 2.0;
              amplitude *= 0.5;
          }
          return value;
      }

      void mainImage( out vec4 fragColor, in vec2 fragCoord ) {
          vec2 uv = fragCoord / iResolution.xy;
          uv = 2.0 * uv - 1.0;
          
          // Korekta proporcji ekranu (aby szum nie był rozciągnięty)
          uv.x *= iResolution.x / iResolution.y;
          
          // --- OBRÓT ---
          // Obracamy cały układ współrzędnych o zadany kąt.
          uv *= rotate2d(uRotation);

          // Przesunięcie wzdłuż błyskawicy (teraz działa w obróconym układzie)
          uv.x += uXOffset;
          
          // Generowanie szumu
          float noiseVal = fbm(uv * uSize + 0.8 * iTime * uSpeed);
          
          // Zniekształcenie osi Y (która teraz jest prostopadła do błyskawicy)
          float distortedY = uv.y + (noiseVal * 2.0 - 1.0); 

          float dist = abs(distortedY);
          vec3 baseColor = hsv2rgb(vec3(uHue / 360.0, 0.7, 0.8));
          vec3 col = baseColor * pow(mix(0.0, 0.07, hash11(iTime * uSpeed)) / dist, 1.0) * uIntensity;
          col = pow(col, vec3(1.0));
          fragColor = vec4(col, 1.0);
      }

      void main() {
          mainImage(gl_FragColor, gl_FragCoord.xy);
      }
    `;

    const startTime = performance.now();
    let gl = null;
    let vertexShader = null;
    let fragmentShader = null;
    let program = null;
    let vertexBuffer = null;
    let observer = null;
    let pollId = null;
    let rafId = null;

    const compileShader = (source, type) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const start = () => {
      pollId = null;
      for (const shader of [vertexShader, fragmentShader]) {
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          console.error('Shader compile error:', gl.getShaderInfoLog(shader));
          return;
        }
      }
      gl.useProgram(program);

      const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
      vertexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

      const aPosition = gl.getAttribLocation(program, 'aPosition');
      gl.enableVertexAttribArray(aPosition);
      gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

      // Lokacje uniformów
      const iResolutionLocation = gl.getUniformLocation(program, 'iResolution');
      const iTimeLocation = gl.getUniformLocation(program, 'iTime');
      const uHueLocation = gl.getUniformLocation(program, 'uHue');
      const uXOffsetLocation = gl.getUniformLocation(program, 'uXOffset');
      const uSpeedLocation = gl.getUniformLocation(program, 'uSpeed');
      const uIntensityLocation = gl.getUniformLocation(program, 'uIntensity');
      const uSizeLocation = gl.getUniformLocation(program, 'uSize');
      const uRotationLocation = gl.getUniformLocation(program, 'uRotation'); // <--- NOWA LOKACJA

      const render = () => {
        // Obsługa zmiany rozmiaru okna w trakcie animacji
        if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
            resizeCanvas();
        }
        
        gl.viewport(0, 0, canvas.width, canvas.height);
        
        // --- OBLICZANIE KĄTA ---
        // Aby linia szła od Prawego Górnego do Lewego Dolnego rogu:
        // Używamy funkcji atan(height / width).
        // Znak minus jest potrzebny, ponieważ obracamy układ współrzędnych w przeciwną stronę, 
        // aby obiekt (błyskawica) obrócił się we właściwą.
        const aspectRatio = canvas.height / canvas.width;
        const diagonalAngle = -Math.atan(aspectRatio);

        gl.uniform2f(iResolutionLocation, canvas.width, canvas.height);
        const currentTime = performance.now();
        gl.uniform1f(iTimeLocation, (currentTime - startTime) / 1000.0);
        gl.uniform1f(uHueLocation, hue);
        gl.uniform1f(uXOffsetLocation, xOffset);
        gl.uniform1f(uSpeedLocation, speed);
        gl.uniform1f(uIntensityLocation, intensity);
        gl.uniform1f(uSizeLocation, size);
        
        // Przekazujemy obliczony kąt do shadera
        gl.uniform1f(uRotationLocation, diagonalAngle);
        
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        rafId = requestAnimationFrame(render);
      };

      // Draw only while the canvas is on screen; browsers already pause rAF in hidden tabs.
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && rafId === null) {
          rafId = requestAnimationFrame(render);
        } else if (!entry.isIntersecting && rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      });
      observer.observe(canvas);
    };

    const setup = () => {
      resizeCanvas();
      gl = canvas.getContext('webgl');
      if (!gl) {
        console.error('WebGL not supported');
        return;
      }
      const parallel = gl.getExtension('KHR_parallel_shader_compile');

      vertexShader = compileShader(vertexShaderSource, gl.VERTEX_SHADER);
      fragmentShader = compileShader(fragmentShaderSource, gl.FRAGMENT_SHADER);
      if (!vertexShader || !fragmentShader) return;

      program = gl.createProgram();
      if (!program) return;
      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);

      if (!parallel) return start();
      const poll = () => {
        if (gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) start();
        else pollId = requestAnimationFrame(poll);
      };
      poll();
    };

    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      setup();
    }, { rootMargin: '600px 0px' });
    near.observe(canvas);

    return () => {
      near.disconnect();
      observer?.disconnect();
      if (pollId !== null) cancelAnimationFrame(pollId);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (!gl) return;
      // No loseContext(): the effect re-runs on the same canvas (Strict Mode, prop change) and a lost context stays lost.
      gl.deleteBuffer(vertexBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [near, hue, xOffset, speed, intensity, size]);

  return <canvas ref={canvasRef} className="lightning-container rounded-[19px]" />;
};

export default Lightning;

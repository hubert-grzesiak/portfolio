"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";

// Client-only and split out: GlassSurface's filter/WebGL code loads only on posts that render <GlassDemo />.
const GlassLens = dynamic(() => import("./GlassLens"), { ssr: false });

// A busy backdrop in the site's ambient palette: straight grid lines and type show the bend best.
const BACKDROP = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='750' viewBox='0 0 1200 750'>
<defs>
<radialGradient id='b'><stop offset='0' stop-color='#3d63ff' stop-opacity='.85'/><stop offset='1' stop-color='#3d63ff' stop-opacity='0'/></radialGradient>
<radialGradient id='v'><stop offset='0' stop-color='#8b5cff' stop-opacity='.75'/><stop offset='1' stop-color='#8b5cff' stop-opacity='0'/></radialGradient>
<radialGradient id='c'><stop offset='0' stop-color='#1ec8f0' stop-opacity='.6'/><stop offset='1' stop-color='#1ec8f0' stop-opacity='0'/></radialGradient>
<radialGradient id='a'><stop offset='0' stop-color='#ff7a5c' stop-opacity='.5'/><stop offset='1' stop-color='#ff7a5c' stop-opacity='0'/></radialGradient>
<pattern id='g' width='50' height='50' patternUnits='userSpaceOnUse'><path d='M50 0H0V50' fill='none' stroke='#fff' stroke-opacity='.11'/></pattern>
</defs>
<rect width='1200' height='750' fill='#05070f'/>
<circle cx='260' cy='220' r='430' fill='url(#b)'/>
<circle cx='960' cy='170' r='380' fill='url(#v)'/>
<circle cx='780' cy='660' r='400' fill='url(#c)'/>
<circle cx='90' cy='720' r='280' fill='url(#a)'/>
<rect width='1200' height='750' fill='url(#g)'/>
<g fill='none' stroke='#fff'><circle cx='900' cy='360' r='72' stroke-opacity='.5'/><circle cx='900' cy='360' r='134' stroke-opacity='.3'/><circle cx='900' cy='360' r='196' stroke-opacity='.16'/></g>
<g fill='#fff'><circle cx='972' cy='360' r='7'/><circle cx='805' cy='265' r='5' fill-opacity='.8'/><circle cx='1040' cy='500' r='4' fill-opacity='.6'/></g>
<text x='80' y='395' fill='#fff' font-family='Georgia, Times New Roman, serif' font-style='italic' font-size='150'>Liquid glass</text>
<text x='86' y='478' fill='#fff' fill-opacity='.72' font-family='ui-monospace, Menlo, Consolas, monospace' font-size='30'>backdrop-filter: url(#lens)</text>
<g font-family='ui-monospace, Menlo, Consolas, monospace' font-size='22' fill='#fff'>
<rect x='86' y='560' width='170' height='48' rx='24' fill='#fff' fill-opacity='.1' stroke='#fff' stroke-opacity='.35'/><text x='118' y='591'>refract</text>
<rect x='276' y='560' width='150' height='48' rx='24' fill='#fff' fill-opacity='.1' stroke='#fff' stroke-opacity='.35'/><text x='308' y='591'>blur</text>
<rect x='446' y='560' width='190' height='48' rx='24' fill='#fff' fill-opacity='.1' stroke='#fff' stroke-opacity='.35'/><text x='478' y='591'>saturate</text>
</g>
</svg>`)}`;

export function GlassDemo() {
  const backdrop = useRef<HTMLImageElement>(null);
  return (
    <figure className="not-prose liquid-glass my-8 rounded-[28px] p-2 sm:p-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] sm:aspect-[16/10]">
        {/* eslint-disable-next-line @next/next/no-img-element -- inline SVG, nothing to optimise, and GlassSurface's WebGL path samples this exact <img> */}
        <img
          ref={backdrop}
          src={BACKDROP}
          alt=""
          width={1200}
          height={750}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-left select-none"
        />
        <GlassLens backdrop={backdrop} />
      </div>
      <figcaption className="px-3 pt-4 pb-2 text-[13px] leading-relaxed text-white/65 sm:px-4">
        React Bits&apos; <code>GlassSurface</code> lensing an image. Drag the lens, tap
        anywhere, or focus it and use the arrow keys. Chromium gets the real
        thing, an SVG displacement map in <code>backdrop-filter: url()</code>.
        Safari and Firefox get a WebGL copy that redraws this one known image,
        which wouldn&apos;t work over live page content; there they&apos;d only
        get blur.
      </figcaption>
    </figure>
  );
}

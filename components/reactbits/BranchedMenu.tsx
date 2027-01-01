'use client';

/*
 * BranchedMenu from React Bits (https://reactbits.dev/micro/branched-menu).
 * Copyright (c) 2026 David Haz. MIT + Commons Clause License Condition v1.0:
 * https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
 * modified: hugeicons replaced with lucide-react; items nest to any depth (nested lists, every row
 * draws its own branch so rows below an open folder can move); optional openIcon on sections;
 * defaultOpen/onToggle use item keys (value ?? label); collapsed bodies are inert; visible focus ring;
 * root is a div instead of nav; mutedColor prop.
 */

import { isValidElement, useLayoutEffect, useRef, useState, type CSSProperties, type FC, type ReactElement } from 'react';
import { Bell, Download, Layers, MousePointer, Palette, Rocket, Settings, Type, type LucideIcon } from 'lucide-react';

type MenuIcon = LucideIcon | ReactElement;

export interface BranchedMenuItem {
  label: string;
  /** unique across the whole tree; falls back to label */
  value?: string;
  icon?: MenuIcon;
  /** shown instead of icon while a section is open */
  openIcon?: MenuIcon;
  children?: BranchedMenuItem[];
}

export interface BranchedMenuProps {
  items?: BranchedMenuItem[];
  /** keys of the sections open at start; defaults to the first root section */
  defaultOpen?: string[];
  defaultActive?: string;
  onSelect?: (value: string, item: BranchedMenuItem) => void;
  onToggle?: (key: string, open: boolean) => void;
  color?: string;
  mutedColor?: string;
  accentColor?: string;
  lineColor?: string;
  width?: number;
  rowHeight?: number;
  indent?: number;
  trunk?: number;
  radius?: number;
  lineWidth?: number;
  fontSize?: number;
  drawDuration?: number;
  foldDuration?: number;
  className?: string;
}

const DEFAULT_ITEMS: BranchedMenuItem[] = [
  {
    label: 'Getting started',
    children: [
      { value: 'install', label: 'Installation', icon: Download },
      { value: 'quick', label: 'Quick start', icon: Rocket },
      { value: 'config', label: 'Configuration', icon: Settings },
      { value: 'theming', label: 'Theming', icon: Palette }
    ]
  },
  {
    label: 'Components',
    children: [
      { value: 'buttons', label: 'Buttons', icon: MousePointer },
      { value: 'typography', label: 'Typography', icon: Type },
      { value: 'overlays', label: 'Overlays', icon: Layers },
      { value: 'toasts', label: 'Toasts', icon: Bell }
    ]
  }
];
const PAD = 6;
const MARK = 16;
const ICON = 16;

const keyOf = (item: BranchedMenuItem) => item.value ?? item.label;
const renderIcon = (icon: MenuIcon) => {
  if (isValidElement(icon)) return icon;
  const Glyph = icon as LucideIcon;
  return <Glyph size={ICON} strokeWidth={1.8} />;
};
// index path from the root to the leaf whose key is `value`, [] when absent
const findPath = (items: BranchedMenuItem[], value: string): number[] => {
  for (let i = 0; i < items.length; i++) {
    const kids = items[i].children;
    if (!kids) {
      if (keyOf(items[i]) === value) return [i];
      continue;
    }
    const sub = findPath(kids, value);
    if (sub.length) return [i, ...sub];
  }
  return [];
};

const SEGMENT = "pointer-events-none absolute rounded-full [background:var(--bm-line)] after:absolute after:inset-0 after:origin-top after:scale-y-0 after:rounded-full after:[background:var(--bm-accent)] after:content-[''] after:[transition:transform_var(--bm-draw)_cubic-bezier(0.23,1,0.32,1)] data-[lit]:after:scale-y-100 motion-reduce:after:transition-none";
const STROKE = 'fill-none [stroke-width:var(--bm-line-w)] [stroke-linecap:round] [stroke-linejoin:round]';
const FOCUS = 'rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--bm-accent)]';

const BranchedMenu: FC<BranchedMenuProps> = ({
  items = DEFAULT_ITEMS,
  defaultOpen,
  defaultActive = '',
  onSelect,
  onToggle,
  color = '#f5f5f5',
  mutedColor,
  accentColor = '#f5f5f5',
  lineColor = '#3f3f46',
  width = 240,
  rowHeight = 36,
  indent = 40,
  trunk = 14,
  radius = 10,
  lineWidth = 1.5,
  fontSize = 14,
  drawDuration = 400,
  foldDuration = 300,
  className = ''
}) => {
  const [open, setOpen] = useState<Set<string>>(
    () => new Set(defaultOpen ?? (items[0]?.children ? [keyOf(items[0])] : []))
  );
  const [active, setActive] = useState(() => {
    if (defaultActive) return defaultActive;
    const first = items.find(it => it.children && open.has(keyOf(it)))?.children?.[0];
    return first ? keyOf(first) : '';
  });
  const rootRef = useRef<HTMLDivElement>(null);
  const heads = useRef<(HTMLButtonElement | null)[]>([]);
  const markerRef = useRef<HTMLSpanElement>(null);

  const path = findPath(items, active);
  const activeSection = path.length > 1 ? path[0] : -1;
  const markerShown = activeSection >= 0 && open.has(keyOf(items[activeSection]));
  useLayoutEffect(() => {
    const place = (glide: boolean) => {
      const m = markerRef.current;
      const el = heads.current[activeSection];
      if (!m) return;
      const on = markerShown && el;
      if (!glide) m.style.transition = 'none';
      if (on) m.style.top = `${el.offsetTop + (el.offsetHeight - MARK) / 2}px`;
      m.toggleAttribute('data-on', Boolean(on));
      if (!glide) {
        void m.offsetHeight;
        m.style.transition = '';
      }
    };
    place(true);
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      place(false);
    });
    if (rootRef.current) ro.observe(rootRef.current);
    return () => ro.disconnect();
  }, [activeSection, markerShown, items, fontSize, rowHeight]);

  const select = (value: string, item: BranchedMenuItem) => {
    setActive(value);
    onSelect?.(value, item);
  };
  const toggle = (key: string) => {
    const isOpen = !open.has(key);
    setOpen(prev => {
      const next = new Set(prev);
      if (isOpen) next.add(key);
      else next.delete(key);
      return next;
    });
    onToggle?.(key, isOpen);
  };

  const r = Math.min(radius, rowHeight / 2 - 2);
  const endX = indent - 8;
  const mid = rowHeight / 2;
  const elbowLength = (Math.PI * r) / 2 + (endX - trunk - r);
  const iconOf = (item: BranchedMenuItem, isOpen: boolean) => {
    const icon = isOpen && item.openIcon ? item.openIcon : item.icon;
    return icon ? (
      <span className="inline-flex flex-none" aria-hidden="true">
        {renderIcon(icon)}
      </span>
    ) : null;
  };

  // `lit` is the rest of the active path inside this list: rows before lit[0] carry the accent past them, lit[0] gets the elbow
  const body = (kids: BranchedMenuItem[], isOpen: boolean, lit: number[], offset: number) => (
    <div
      className="grid [transition:grid-template-rows_var(--bm-fold)_cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
      style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
      inert={!isOpen}
    >
      <div className="min-h-0 overflow-hidden">
        <ul className="m-0 list-none p-0" style={{ marginLeft: offset, paddingTop: PAD, paddingBottom: PAD / 2 }}>
          {kids.map((kid, k) => {
            const key = keyOf(kid);
            const grand = kid.children;
            const kidOpen = grand ? open.has(key) : false;
            const kidActive = !grand && key === active;
            const onPath = lit[0] === k;
            const passed = lit.length > 0 && k < lit[0];
            const lift = k === 0 ? PAD : 0;
            return (
              <li key={key} className="relative">
                <span
                  aria-hidden="true"
                  className={SEGMENT}
                  style={{ left: trunk - lineWidth / 2, width: lineWidth, top: -lift, height: lift + mid - r }}
                  data-lit={onPath || passed ? '' : undefined}
                />
                {k < kids.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className={SEGMENT}
                    style={{ left: trunk - lineWidth / 2, width: lineWidth, top: mid - r, bottom: 0 }}
                    data-lit={passed ? '' : undefined}
                  />
                ) : null}
                <svg
                  className="pointer-events-none absolute left-0 overflow-visible"
                  style={{ top: mid - r }}
                  width={indent}
                  height={r}
                  aria-hidden="true"
                >
                  <path className={`${STROKE} [stroke:var(--bm-line)]`} d={`M ${trunk} 0 A ${r} ${r} 0 0 0 ${trunk + r} ${r} H ${endX}`} />
                  <path
                    className={`${STROKE} [stroke:var(--bm-accent)] [transition:stroke-dashoffset_var(--bm-draw)_cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none`}
                    d={`M ${trunk} 0 A ${r} ${r} 0 0 0 ${trunk + r} ${r} H ${endX}`}
                    style={{ strokeDasharray: elbowLength, strokeDashoffset: onPath ? 0 : elbowLength }}
                  />
                </svg>
                <button
                  type="button"
                  className={`m-0 box-border flex w-fit cursor-pointer items-center gap-2 border-0 bg-transparent py-0 pr-2 text-left [height:var(--bm-row)] [padding-left:var(--bm-indent)] [color:var(--bm-muted)] [font-family:inherit] [-webkit-tap-highlight-color:transparent] [transition:color_200ms_ease] hover:[color:var(--bm-ink)] data-[open]:[color:var(--bm-ink)] data-[active]:font-medium data-[active]:[color:var(--bm-accent)] ${FOCUS}`}
                  aria-expanded={grand ? kidOpen : undefined}
                  aria-current={kidActive ? 'true' : undefined}
                  data-active={kidActive ? '' : undefined}
                  data-open={kidOpen ? '' : undefined}
                  onClick={() => (grand ? toggle(key) : select(key, kid))}
                >
                  {iconOf(kid, kidOpen)}
                  <span className="whitespace-nowrap">{kid.label}</span>
                </button>
                {grand ? body(grand, kidOpen, onPath ? lit.slice(1) : [], indent + ICON / 2 - trunk) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={`relative flex w-fit max-w-[min(var(--bm-w),100%)] flex-col pl-3.5 leading-[1.2] [color:var(--bm-ink)] [font-family:inherit] [font-size:var(--bm-font)] before:absolute before:top-2 before:bottom-0 before:left-0 before:w-0.5 before:rounded-[1px] before:[background:linear-gradient(to_bottom,var(--bm-line)_0%,var(--bm-line)_55%,transparent_100%)] before:content-['']${className ? ` ${className}` : ''}`}
      style={
        {
          '--bm-w': `${width}px`,
          '--bm-ink': color,
          '--bm-accent': accentColor,
          '--bm-line': lineColor,
          '--bm-font': `${fontSize}px`,
          '--bm-row': `${rowHeight}px`,
          '--bm-indent': `${indent}px`,
          '--bm-line-w': lineWidth,
          '--bm-draw': `${drawDuration}ms`,
          '--bm-muted': mutedColor ?? `color-mix(in srgb, ${color} 55%, transparent)`,
          '--bm-fold': `${foldDuration}ms`
        } as CSSProperties
      }
    >
      <span
        ref={markerRef}
        className="absolute -top-px left-0 z-[1] h-4 w-0.5 rounded-[1px] opacity-0 [background:var(--bm-accent)] [transition:top_220ms_cubic-bezier(0.23,1,0.32,1),opacity_150ms_ease] data-[on]:opacity-100 motion-reduce:[transition:opacity_150ms_ease]"
        aria-hidden="true"
      />
      <ul className="m-0 flex list-none flex-col p-0">
        {items.map((item, i) => {
          const key = keyOf(item);
          const kids = item.children;
          const isOpen = kids ? open.has(key) : false;
          const leafActive = !kids && key === active;
          return (
            <li key={key} className="flex flex-col">
              <button
                ref={el => {
                  heads.current[i] = el;
                }}
                type="button"
                className={`m-0 flex w-fit cursor-pointer items-center gap-2 border-0 bg-transparent py-[9px] text-left font-medium [color:var(--bm-muted)] [font-family:inherit] [font-size:calc(var(--bm-font)+1px)] [-webkit-tap-highlight-color:transparent] [transition:color_200ms_ease] data-[open]:[color:var(--bm-ink)] data-[active]:[color:var(--bm-accent)] hover:[color:var(--bm-ink)] ${FOCUS}`}
                aria-expanded={kids ? isOpen : undefined}
                aria-current={leafActive ? 'true' : undefined}
                data-active={leafActive ? '' : undefined}
                data-open={isOpen ? '' : undefined}
                onClick={() => (kids ? toggle(key) : select(key, item))}
              >
                {iconOf(item, isOpen)}
                {item.label}
              </button>
              {kids ? body(kids, isOpen, path[0] === i ? path.slice(1) : [], item.icon ? ICON / 2 - trunk : 0) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default BranchedMenu;

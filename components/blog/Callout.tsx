import { cn } from "@/lib/utils";
import { Info, OctagonAlert, TriangleAlert } from "lucide-react";
import { ReactNode } from "react";

interface CalloutProps {
  children?: ReactNode;
  type?: "default" | "warning" | "danger";
}

// Tinted glass: both the fill and the specular rim (the glass ::before) take the callout's colour.
const tones = {
  default: {
    Icon: Info,
    box: "[--glass-fill:rgb(96_140_255/0.1)] before:bg-[linear-gradient(135deg,rgb(143_178_255/0.8),rgb(143_178_255/0.08)_45%,rgb(143_178_255/0.4))]",
    icon: "text-[#a9c2ff]",
  },
  warning: {
    Icon: TriangleAlert,
    box: "[--glass-fill:rgb(255_184_77/0.09)] before:bg-[linear-gradient(135deg,rgb(255_200_110/0.8),rgb(255_200_110/0.08)_45%,rgb(255_200_110/0.4))]",
    icon: "text-[#ffc86e]",
  },
  danger: {
    Icon: OctagonAlert,
    box: "[--glass-fill:rgb(255_90_90/0.1)] before:bg-[linear-gradient(135deg,rgb(255_130_130/0.8),rgb(255_130_130/0.08)_45%,rgb(255_130_130/0.4))]",
    icon: "text-[#ff9a9a]",
  },
};

export function Callout({ children, type = "default" }: CalloutProps) {
  const { Icon, box, icon } = tones[type] ?? tones.default;

  return (
    <div
      role="note"
      className={cn(
        "liquid-glass my-8 flex gap-3.5 rounded-[20px] p-5 sm:gap-4 sm:p-6",
        box,
      )}
    >
      <Icon
        className={cn("mt-[0.35em] h-5 w-5 shrink-0", icon)}
        aria-hidden="true"
      />
      <div className="min-w-0 [&>:first-child]:mt-0 [&>:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}

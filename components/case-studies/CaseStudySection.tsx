import Reveal from "@components/v3/home/Reveal";
import { cn } from "@lib/utils";
import { useId, type ReactNode } from "react";

export const eyebrow =
  "text-[12px] leading-none font-semibold tracking-[0.2em] text-white/60 uppercase";

// Shell shared by every case-study section: eyebrow + h2 on the transparent canvas, revealed on scroll.
// Children may include absolutely positioned decor with -z-10; the content box is the containing block.
const CaseStudySection = ({
  label,
  title,
  children,
  className,
}: {
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
}) => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "relative isolate overflow-x-clip px-5 py-16 sm:px-6 lg:py-24",
        className,
      )}
    >
      <Reveal
        className="mx-auto max-w-[1120px]"
        viewport={{ once: true, amount: 0, margin: "0px 0px -90px 0px" }}
      >
        <p className={eyebrow}>{label}</p>
        <h2
          id={headingId}
          className="mt-4 max-w-[760px] text-[34px] leading-[1.05] font-semibold tracking-[-0.03em] text-white sm:text-[48px]"
        >
          {title}
        </h2>
        <div className="relative mt-10 lg:mt-12">{children}</div>
      </Reveal>
    </section>
  );
};

export default CaseStudySection;

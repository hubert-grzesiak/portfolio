"use client"

import dynamic from "next/dynamic"
import type { Toaster as SonnerToaster } from "sonner"

const Sonner = dynamic(() => import("sonner").then((m) => m.Toaster), {
  ssr: false,
})

type ToasterProps = React.ComponentProps<typeof SonnerToaster>

// unstyled: Sonner's own CSS is unlayered and would beat the glass classes.
const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="dark"
      className="toaster group"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "liquid-glass-strong flex w-full items-center gap-3 rounded-[20px] px-4 py-3.5 font-sans text-[14px] text-white",
          content: "flex min-w-0 flex-1 flex-col gap-0.5",
          title: "font-semibold",
          description: "text-[13px] leading-5",
          icon: "flex shrink-0 text-white/80",
          actionButton:
            "shrink-0 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-black",
          cancelButton:
            "shrink-0 rounded-full px-3 py-1.5 text-[12px] font-medium text-white/70 hover:text-white",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }

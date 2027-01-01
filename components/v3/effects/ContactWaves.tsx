import LazyGradientWaves from "@components/v3/shared/LazyGradientWaves";

export default function ContactWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-[80%] [mask-image:linear-gradient(to_bottom,transparent,black_40%,black_85%,transparent)]"
    >
      <LazyGradientWaves
        horizonColor="#16206b"
        waveColor="#6a78ff"
        crestColor="#d6e2ff"
        quality="low"
        dpr={1.5}
        speed={0.3}
        opacity={0.8}
        grain={0.15}
      />
    </div>
  );
}

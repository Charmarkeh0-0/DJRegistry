import Image from "next/image";

export function DjiboutiMap({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`group relative w-full overflow-hidden rounded-2xl ${className}`}
    >
      <Image
        src="/images/banners/djibouti-digital.png"
        alt=""
        width={1280}
        height={720}
        sizes="(min-width: 1024px) 450px, 100vw"
        className="block h-auto w-full object-contain opacity-95 transition-transform duration-700 group-hover:scale-105 motion-safe:animate-[footer-map-glow_5s_ease-in-out_infinite]"
      />
    </div>
  );
}
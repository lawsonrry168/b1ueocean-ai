import Image from "next/image";

export function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/images/logo-mark.png"
        alt=""
        width={374}
        height={374}
        className="h-full w-auto"
        aria-hidden
      />
      <span className="text-lg font-bold tracking-tight text-ink">
        b1ueocean<span className="text-ocean">.ai</span>
      </span>
    </span>
  );
}

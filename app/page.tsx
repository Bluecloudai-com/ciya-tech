import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "CIYA Technologies — Coming soon",
  description: "Our new site is on its way.",
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-1 flex-col items-center justify-center gap-6 bg-[#01001f] px-6 text-center">
      <Image
        src="/ciya-c-mark.png"
        alt="CIYA Technologies"
        width={410}
        height={472}
        preload
        className="h-auto w-16 sm:w-20"
      />
      <h1 className="font-[Arial,Helvetica,sans-serif] text-5xl font-bold tracking-tight text-[#EB3647] sm:text-7xl">
        Coming soon
      </h1>
      <p className="max-w-md text-base text-[#f0f0f0]/70 sm:text-lg">
        We&rsquo;re building something new. Check back shortly.
      </p>
    </main>
  );
}

import type { Metadata } from "next";
import { GalleryTabs } from "@/components/GalleryTabs";

export const metadata: Metadata = {
  title: "Campus & Clinical Gallery",
  description:
    "Explore Sri Raj Trust Hospital's Mithapur campus, 24/7 emergency wing, surgical leadership, and nursing training labs.",
  alternates: { canonical: "/gallery" },
};

interface GalleryPageProps {
  searchParams: Promise<{ tab?: string }>;
}

export default async function GalleryPage({ searchParams }: GalleryPageProps) {
  const params = await searchParams;
  const tab =
    params.tab === "videos" || params.tab === "news" ? params.tab : "photos";

  return (
    <section className="py-12 sm:py-16 bg-[#F8F7F4] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2.5 max-w-2xl">
          <span className="inline-block px-2.5 py-1 rounded-md bg-[#EFF4F2] border border-[#DCE6E1] text-[#005450] text-xs font-semibold">
            Mithapur Campus Tour
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#004D49]">
            Campus &amp; Clinical Gallery
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Explore our hospital infrastructure, 24/7 emergency &amp; diagnostic
            wing, surgical leadership, and nursing training labs in Patna.
          </p>
        </div>

        <GalleryTabs initialTab={tab} />
      </div>
    </section>
  );
}

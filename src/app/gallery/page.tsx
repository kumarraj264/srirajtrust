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
    <section className="py-10 sm:py-14 pb-20 bg-[#F8F7F4] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GalleryTabs initialTab={tab} />
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { PlayCircle, Newspaper, X, Expand, ExternalLink } from "lucide-react";

interface PhotoCard {
  id: string;
  category: "Hospital Campus" | "Clinical & Community" | "Press & Events";
  eyebrow: string;
  title: string;
  thumb: string;
  full: string;
  fallback: string;
}

interface VideoCard {
  id: string;
  youtubeId: string;
  title: string;
  channel: string;
  thumbnail: string;
}

interface NewsCard {
  id: string;
  eyebrow: string;
  title: string;
  image: string;
  fallback: string;
}

const PHOTO_CARDS: PhotoCard[] = [
  {
    id: "photo-01",
    category: "Clinical & Community",
    eyebrow: "HOSPITAL LEADERSHIP",
    title: "Ex CM, Doctors, Dignitaries & Hospital Team Together at Campus Event",
    thumb: "/images/uploads/IMG-20240426-WA0004.webp",
    full: "/images/uploads/IMG-20240426-WA0004.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-02",
    category: "Hospital Campus",
    eyebrow: "HOSPITAL CAMPUS",
    title: "Sri Raj Trust Hospital Exterior Signage — Mithapur Bus Stand Rd",
    thumb: "/images/uploads/SAI_4647-1.webp",
    full: "/images/uploads/SAI_4647-1.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-03",
    category: "Hospital Campus",
    eyebrow: "HOSPITAL CAMPUS",
    title: "Main Entrance of Sri Raj Trust Hospital & Nursing Institute",
    thumb: "/images/uploads/SAI_4648-1.png",
    full: "/images/uploads/SAI_4648-1.png",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-04",
    category: "Clinical & Community",
    eyebrow: "SURGICAL UNIT",
    title: "Equipped Operation Theatre with C-Arm Imaging & Patient Monitors",
    thumb: "/images/uploads/Image_20230102_0028.webp",
    full: "/images/uploads/Image_20230102_0028.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-05",
    category: "Hospital Campus",
    eyebrow: "ACADEMIC CAMPUS",
    title: "Nursing & Paramedical Students with Faculty in Lecture Hall",
    thumb: "/images/uploads/WhatsApp-Image-2023-04-28-at-1.18.36-AM-1.webp",
    full: "/images/uploads/WhatsApp-Image-2023-04-28-at-1.18.36-AM-1.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-06",
    category: "Press & Events",
    eyebrow: "ANNUAL FUNCTION",
    title: "Dignitaries & Faculty Addressing Students at Annual Ceremony",
    thumb: "/images/uploads/WhatsApp-Image-2023-05-02-at-5.19.07-PM.webp",
    full: "/images/uploads/WhatsApp-Image-2023-05-02-at-5.19.07-PM.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-07",
    category: "Press & Events",
    eyebrow: "AWARENESS SEMINAR",
    title: "Chief Guest Presenting Memento to Nursing Student on Stage",
    thumb: "/images/uploads/HEPETITIES-PHOTO-PAPER-CUTTING_page-0001.webp",
    full: "/images/uploads/HEPETITIES-PHOTO-PAPER-CUTTING_page-0001.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-08",
    category: "Hospital Campus",
    eyebrow: "CLINICAL TRAINING",
    title: "Nursing & Paramedical Students in Practical Laboratory",
    thumb: "/images/uploads/Image_20230102_0003.webp",
    full: "/images/uploads/Image_20230102_0003.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-09",
    category: "Hospital Campus",
    eyebrow: "INSTITUTE LIBRARY",
    title: "Medical & Nursing Textbooks Library at Mithapur Campus",
    thumb: "/images/uploads/Image_20230102_0064.webp",
    full: "/images/uploads/Image_20230102_0064.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-10",
    category: "Press & Events",
    eyebrow: "INAUGURAL CEREMONY",
    title: "Doctors & Guests Cutting Ribbon at Inaugural Event",
    thumb: "/images/uploads/photo-2-1.webp",
    full: "/images/uploads/photo-2-1.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-11",
    category: "Press & Events",
    eyebrow: "MEDICAL SEMINAR",
    title: "Auditorium Filled with Nursing & Paramedical Students",
    thumb: "/images/uploads/SAI_4650.webp",
    full: "/images/uploads/SAI_4650.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-12",
    category: "Press & Events",
    eyebrow: "ORAL CANCER SEMINAR",
    title: "Ceremonial Lamp Lighting at Seminar on Oral Cancer",
    thumb: "/images/uploads/SAI_4661.webp",
    full: "/images/uploads/SAI_4661.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-13",
    category: "Press & Events",
    eyebrow: "ORAL CANCER SEMINAR",
    title: "Dignitaries & Speakers Together on Stage at Oral Cancer Seminar",
    thumb: "/images/uploads/SAI_4663.webp",
    full: "/images/uploads/SAI_4663.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-14",
    category: "Press & Events",
    eyebrow: "ORAL CANCER SEMINAR",
    title: "Panel of Doctors Holding Awareness Booklets on Stage",
    thumb: "/images/uploads/SAI_4708.webp",
    full: "/images/uploads/SAI_4708.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-15",
    category: "Press & Events",
    eyebrow: "MEDICAL SEMINAR",
    title: "Students in White Lab Coats Attending Clinical Seminar",
    thumb: "/images/uploads/SAI_4760.webp",
    full: "/images/uploads/SAI_4760.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-16",
    category: "Clinical & Community",
    eyebrow: "STUDENT TRAINING",
    title: "Faculty Member Distributing Training Kits to Nursing Student",
    thumb: "/images/uploads/SAI_4804.webp",
    full: "/images/uploads/SAI_4804.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-17",
    category: "Press & Events",
    eyebrow: "TEACHERS' DAY",
    title: "Dignitaries & Speaker Addressing Teachers' Day Celebration",
    thumb: "/images/uploads/WhatsApp-Image-2023-03-22-at-10.37.10-AM-2.webp",
    full: "/images/uploads/WhatsApp-Image-2023-03-22-at-10.37.10-AM-2.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-18",
    category: "Press & Events",
    eyebrow: "FAREWELL 2019–22",
    title: "Faculty, Guests & Students at Nursing Institute Farewell Party",
    thumb: "/images/uploads/WhatsApp-Image-2023-05-02-at-5.19.04-PM.webp",
    full: "/images/uploads/WhatsApp-Image-2023-05-02-at-5.19.04-PM.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-19",
    category: "Press & Events",
    eyebrow: "FAREWELL 2019–22",
    title: "Students & Faculty Holding Trophies & Mementos at Farewell",
    thumb: "/images/uploads/WhatsApp-Image-2023-05-02-at-5.19.05-PM.webp",
    full: "/images/uploads/WhatsApp-Image-2023-05-02-at-5.19.05-PM.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-20",
    category: "Press & Events",
    eyebrow: "WORLD HEALTH DAY",
    title: "Students & Faculty in \"My Health, My Right\" World Health Day Event",
    thumb: "/images/uploads/IMG-20240423-WA0009.webp",
    full: "/images/uploads/IMG-20240423-WA0009.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-21",
    category: "Press & Events",
    eyebrow: "ORAL CANCER SEMINAR",
    title: "Dignitaries Receiving Mementos on Stage at Oral Cancer Seminar",
    thumb: "/images/uploads/IMG-20240426-WA0002.webp",
    full: "/images/uploads/IMG-20240426-WA0002.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-22",
    category: "Hospital Campus",
    eyebrow: "CLASSROOM",
    title: "Nursing & Paramedical Students in White Lab Coats in Classroom",
    thumb: "/images/uploads/IMG-20240426-WA0003.webp",
    full: "/images/uploads/IMG-20240426-WA0003.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-23",
    category: "Clinical & Community",
    eyebrow: "FREE HEALTH CAMP",
    title: "Doctors & Medical Staff Checking Blood Pressure at Free Health Camp",
    thumb: "/images/uploads/IMG-20240426-WA0006.webp",
    full: "/images/uploads/IMG-20240426-WA0006.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-24",
    category: "Hospital Campus",
    eyebrow: "TRAINING ROOM",
    title: "Nursing Students in Uniform Posing Inside Clinical Training Room",
    thumb: "/images/uploads/IMG-20240426-WA0007.webp",
    full: "/images/uploads/IMG-20240426-WA0007.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-25",
    category: "Clinical & Community",
    eyebrow: "FREE HEALTH CAMP",
    title: "Medical Staff & Volunteers Assisting Patients at Health Camp Desk",
    thumb: "/images/uploads/IMG-20240426-WA0008.webp",
    full: "/images/uploads/IMG-20240426-WA0008.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-26",
    category: "Press & Events",
    eyebrow: "WORLD HEALTH DAY",
    title: "Sri Raj Nursing & Paramedical Students on World Health Day",
    thumb: "/images/uploads/IMG-20240423-WA0053.webp",
    full: "/images/uploads/IMG-20240423-WA0053.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-27",
    category: "Press & Events",
    eyebrow: "WORLD HEALTH DAY",
    title: "Faculty Presenting Trophy to Students on World Health Day",
    thumb: "/images/uploads/IMG-20240423-WA0015.webp",
    full: "/images/uploads/IMG-20240423-WA0015.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-28",
    category: "Press & Events",
    eyebrow: "WORLD HEALTH DAY",
    title: "Students Celebrating Trophy Win at World Health Day Sports Event",
    thumb: "/images/uploads/IMG-20240423-WA0023.webp",
    full: "/images/uploads/IMG-20240423-WA0023.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "photo-29",
    category: "Press & Events",
    eyebrow: "WORLD HEALTH DAY",
    title: "Students Posing with Trophy in Front of World Health Day Banner",
    thumb: "/images/uploads/IMG-20240423-WA0031.webp",
    full: "/images/uploads/IMG-20240423-WA0031.webp",
    fallback: "/images/campus-main.png",
  },
  ...[
    "IMG-20261229-WA0002.jpg",
    "IMG-20261229-WA0003.jpg",
    "IMG-20261229-WA0004.jpg",
    "IMG-20261229-WA0005.jpg",
    "IMG-20261229-WA0006.jpg",
    "IMG-20261229-WA0008.jpg",
    "IMG-20261229-WA0010.jpg",
    "IMG-20261229-WA0011.jpg",
    "IMG-20261229-WA0012.jpg",
    "IMG-20261229-WA0013.jpg",
    "IMG-20261229-WA0015.jpg",
    "IMG-20261229-WA0016.jpg",
    "IMG-20261229-WA0019.jpg",
    "IMG-20261229-WA0021.jpg",
    "IMG-20261229-WA0022.jpg",
    "IMG-20261229-WA0023.jpg",
    "IMG-20261229-WA0024.jpg",
    "IMG-20261229-WA0025.jpg",
    "IMG-20261229-WA0027.jpg",
    "IMG-20261229-WA0031.jpg",
    "IMG-20261229-WA0032.jpg",
    "IMG-20261229-WA0034.jpg",
    "IMG-20261229-WA0035.jpg",
    "IMG-20261229-WA0036.jpg",
    "IMG-20261229-WA0037.jpg",
    "IMG-20261229-WA0038.jpg",
    "IMG-20261229-WA0039.jpg",
    "IMG-20261229-WA0042.jpg",
    "IMG-20261229-WA0043.jpg",
    "IMG-20261229-WA0044.jpg",
    "IMG-20261229-WA0046.jpg",
    "IMG-20261229-WA0047.jpg",
    "IMG-20261229-WA0048.jpg",
    "IMG-20261229-WA0049.jpg",
    "IMG-20261229-WA0051.jpg",
    "IMG-20261229-WA0052.jpg",
    "IMG-20261229-WA0054.jpg",
    "IMG-20261229-WA0055.jpg",
    "IMG-20261229-WA0056.jpg",
    "IMG-20261229-WA0057.jpg",
    "IMG-20261229-WA0058.jpg",
    "IMG-20261229-WA0060.jpg",
    "IMG-20261229-WA0062.jpg",
    "IMG-20261229-WA0063.jpg",
  ].map((filename, idx): PhotoCard => ({
    id: `photo-${30 + idx}`,
    category: "Clinical & Community",
    eyebrow: "CAMPUS & CLINICAL LIFE",
    title: `Sri Raj Trust Hospital & Institute Highlight #${idx + 1}`,
    thumb: `/images/uploads/${filename}`,
    full: `/images/uploads/${filename}`,
    fallback: "/images/campus-main.png",
  })),
];

/* 8 working YouTube videos from /video-gallery/ (unavailable pu0paxvmsr0 excluded) */
const VIDEO_CARDS: VideoCard[] = [
  {
    id: "vid-1",
    youtubeId: "uxg7roN2ESo",
    title: "Sri Raj Trust Hospital — Campus & Facilities Overview",
    channel: "Sri Raj Trust Hospital",
    thumbnail: "/images/videos/vid-1.webp",
  },
  {
    id: "vid-2",
    youtubeId: "5N7W2KdNW_E",
    title:
      "Dr. N.P. Priyedershy on Environmental Changes & Global Warming Awareness",
    channel: "Shrestha News",
    thumbnail: "/images/videos/vid-2.jpg",
  },
  {
    id: "vid-3",
    youtubeId: "xaGkywHHF3Q",
    title: "Impact of Pollution on Daily Health — Insights by Dr. N.P. Priyedershy",
    channel: "Shrestha News",
    thumbnail: "/images/videos/vid-3.jpg",
  },
  {
    id: "vid-4",
    youtubeId: "v8SYm-NDKbY",
    title: "Sri Raj Nursing Training Institute — Farewell Ceremony",
    channel: "Sr News Bihar Network",
    thumbnail: "/images/videos/vid-4.jpg",
  },
  {
    id: "vid-5",
    youtubeId: "vyTk3u1IwMc",
    title: "Sri Raj Nursing & Paramedical Institute — Admissions Overview",
    channel: "MITS Globals",
    thumbnail: "/images/videos/vid-5.jpg",
  },
  {
    id: "vid-6",
    youtubeId: "RHVeUNjn9Sk",
    title: "Doctors' Day Message by Dr. N.P. Priyedershy on Preventive Care",
    channel: "Sr News Bihar Network",
    thumbnail: "/images/videos/vid-6.jpg",
  },
  {
    id: "vid-7",
    youtubeId: "9Fkr3UgxcQA",
    title:
      "Nurses' Day Address by Director Dr. N.P. Priyedershy, Sri Raj Trust Hospital",
    channel: "News Adda 24",
    thumbnail: "/images/videos/vid-7.webp",
  },
  {
    id: "vid-8",
    youtubeId: "yZ0RmOMbaaU",
    title: "Covid-19 Prevention & Safety Guidance by Dr. N.P. Priyedershy",
    channel: "BEKHAUF INDIA NEWS",
    thumbnail: "/images/videos/vid-8.webp",
  },
];

/* 12 press clippings from /news-gallery/ */
const NEWS_CARDS: NewsCard[] = [
  {
    id: "news-01",
    eyebrow: "GREEN INITIATIVE",
    title: "105 Neem Saplings Planted on Gandhi & Shastri Jayanti",
    image: "/images/news/WhatsApp-Image-2023-11-28-at-6.13.14-PM-1.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "news-02",
    eyebrow: "TEACHERS' DAY",
    title: "Teachers' Day Felicitation Program at Sri Raj Nursing Institute",
    image: "/images/news/WhatsApp-Image-2023-11-28-at-6.13.14-PM.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "news-03",
    eyebrow: "PATNA JAGRAN",
    title: "Farewell Ceremony Held for 2019–22 Batch Nursing Students",
    image: "/images/news/WhatsApp-Image-2023-11-28-at-6.13.15-PM-1.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "news-04",
    eyebrow: "IMA HALL, PATNA",
    title: "Senior Nursing Batch Farewell Celebration at IMA Hall",
    image: "/images/news/WhatsApp-Image-2023-11-28-at-6.13.15-PM-2.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "news-05",
    eyebrow: "PATNA JAGRAN",
    title: "Sri Raj Nursing Institute Farewell Event — Print Feature",
    image: "/images/news/WhatsApp-Image-2023-11-28-at-6.13.15-PM.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "news-06",
    eyebrow: "AKU AFFILIATION",
    title: "Aryabhatta Knowledge University Grants Affiliation for B.Sc. MLT & OTT",
    image: "/images/news/WhatsApp-Image-2023-11-28-at-6.13.13-PM-1.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "news-07",
    eyebrow: "EDITORIAL BY DR. N.P. PRIYEDERSHY",
    title: "Childhood Welfare & Social Awareness Article by Dr. N.P. Priyedershy",
    image: "/images/news/WhatsApp-Image-2023-11-28-at-6.13.13-PM-2.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "news-08",
    eyebrow: "WORLD HEPATITIS DAY",
    title: "One-Day Seminar Organized on World Hepatitis Day at Institute",
    image: "/images/news/HEPETITIES-PAPER-CUTTING_page-0002.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "news-09",
    eyebrow: "TEACHERS' DAY",
    title: "Guru-Shishya Tradition Highlighted at Teachers' Day Felicitation",
    image: "/images/news/WhatsApp-Image-2023-11-28-at-6.13.13-PM-3-1.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "news-10",
    eyebrow: "CAMPUS CELEBRATION",
    title: "Traditional New Year Celebration at Sri Raj Nursing Training Institute",
    image: "/images/news/IMG-20240423-WA0013.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "news-11",
    eyebrow: "CAMPUS CELEBRATION",
    title: "New Year Cultural Program at Sri Raj Nursing Institute",
    image: "/images/news/IMG-20240423-WA0014.webp",
    fallback: "/images/campus-main.png",
  },
  {
    id: "news-12",
    eyebrow: "DAINIK BHASKAR",
    title: "World Health Day Sports & Awareness Program Coverage",
    image: "/images/news/IMG-20240423-WA0011.webp",
    fallback: "/images/campus-main.png",
  },
];

interface GalleryTabsProps {
  initialTab?: "photos" | "videos" | "news";
}

function GalleryCardImage({
  src,
  fallback,
  alt,
  className,
}: {
  src: string;
  fallback?: string;
  alt: string;
  className?: string;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#EFF4F2] animate-pulse"
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={(e) => {
          const img = e.currentTarget;
          if (
            fallback &&
            typeof window !== "undefined" &&
            img.src !== window.location.origin + fallback
          ) {
            img.src = fallback;
          } else {
            setLoaded(true);
          }
        }}
        className={
          className ||
          "relative w-full h-full object-cover opacity-100 group-hover:scale-105 transition-transform duration-300"
        }
      />
    </>
  );
}

export function GalleryTabs({ initialTab = "photos" }: GalleryTabsProps) {
  const [filter, setFilter] = useState<string>(
    initialTab === "videos"
      ? `Videos (${VIDEO_CARDS.length})`
      : initialTab === "news"
        ? `News (${NEWS_CARDS.length})`
        : `All Photos (${PHOTO_CARDS.length})`
  );
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    thumb: string;
    fallback: string;
    eyebrow: string;
    title: string;
  } | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoCard | null>(null);

  const pills = [
    `All Photos (${PHOTO_CARDS.length})`,
    "Hospital Campus",
    "Clinical & Community",
    "Press & Events",
    `Videos (${VIDEO_CARDS.length})`,
    `News (${NEWS_CARDS.length})`,
  ];

  const isVideos = filter.startsWith("Videos");
  const isNews = filter.startsWith("News");

  const visiblePhotos = filter.startsWith("All Photos")
    ? PHOTO_CARDS
    : PHOTO_CARDS.filter((p) => p.category === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2.5">
        {pills.map((pill) => {
          const active = filter === pill;
          return (
            <button
              key={pill}
              type="button"
              onClick={() => setFilter(pill)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${active
                ? "bg-[#005450] text-white"
                : "bg-white text-slate-700 border border-[#E5E3DC] hover:border-[#005450] hover:text-[#005450]"
                }`}
            >
              {pill}
            </button>
          );
        })}
      </div>

      {/* Photo Gallery Grid */}
      {!isVideos && !isNews && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((card) => (
            <article
              key={card.id}
              onClick={() =>
                setLightboxImage({
                  src: card.full,
                  thumb: card.thumb,
                  fallback: card.fallback,
                  eyebrow: card.eyebrow,
                  title: card.title,
                })
              }
              className="group cursor-pointer bg-white rounded-xl border border-[#E5E3DC] overflow-hidden shadow-xs hover:shadow-md transition-all"
            >
              <div className="relative h-56 bg-[#EFF4F2] overflow-hidden">
                <GalleryCardImage
                  src={card.thumb}
                  fallback={card.fallback}
                  alt={card.title}
                />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
              <div className="p-4 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#005450]">
                  {card.eyebrow}
                </p>
                <h2 className="text-sm sm:text-base font-bold text-[#004D49]">
                  {card.title}
                </h2>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Video Gallery Grid (8 working YouTube videos) */}
      {isVideos && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VIDEO_CARDS.map((video) => (
            <article
              key={video.id}
              onClick={() => setActiveVideo(video)}
              className="group cursor-pointer bg-white rounded-xl border border-[#E5E3DC] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 bg-[#EFF4F2] overflow-hidden">
                  <GalleryCardImage
                    src={video.thumbnail}
                    alt={video.title}
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <PlayCircle className="w-14 h-14 text-white drop-shadow-lg" />
                  </div>
                </div>
                <div className="p-4 space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#005450]">
                    {video.channel}
                  </p>
                  <h2 className="text-sm sm:text-base font-bold text-[#004D49] line-clamp-2">
                    {video.title}
                  </h2>
                </div>
              </div>
              <div className="px-4 pb-4">
                <a
                  href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#005450]"
                >
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* News Gallery Grid (12 newspaper clippings) */}
      {isNews && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {NEWS_CARDS.map((item) => (
            <article
              key={item.id}
              onClick={() =>
                setLightboxImage({
                  src: item.image,
                  thumb: item.image,
                  fallback: item.fallback,
                  eyebrow: item.eyebrow,
                  title: item.title,
                })
              }
              className="group cursor-pointer bg-white rounded-xl border border-[#E5E3DC] overflow-hidden shadow-xs hover:shadow-md transition-all"
            >
              <div className="relative h-60 bg-[#EFF4F2] overflow-hidden">
                <GalleryCardImage
                  src={item.image}
                  fallback={item.fallback}
                  alt={item.title}
                />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
              <div className="p-4 space-y-1">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#005450]">
                  <Newspaper className="w-3.5 h-3.5" />
                  <span>{item.eyebrow}</span>
                </p>
                <h2 className="text-sm sm:text-base font-bold text-[#004D49]">
                  {item.title}
                </h2>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Lightbox Modal for Photos & News Clippings */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-lg bg-black/60 hover:bg-black/80 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-slate-950 flex items-center justify-center min-h-[280px] sm:min-h-[380px] max-h-[75vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src === lightboxImage.src && lightboxImage.thumb && lightboxImage.thumb !== lightboxImage.src) {
                    img.src = lightboxImage.thumb;
                  } else if (!img.src.endsWith("/images/campus-main.png")) {
                    img.src = "/images/campus-main.png";
                  }
                }}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 bg-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#005450]">
                {lightboxImage.eyebrow}
              </p>
              <p className="text-base font-bold text-[#004D49]">
                {lightboxImage.title}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video player"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-lg bg-black/70 hover:bg-black text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-video bg-black">
              <iframe
                title={activeVideo.title}
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
            <div className="p-4 bg-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#005450]">
                {activeVideo.channel}
              </p>
              <p className="text-base font-bold text-[#004D49]">
                {activeVideo.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  PlayCircle,
  Newspaper,
  X,
  Expand,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";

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
  eager = false,
}: {
  src: string;
  fallback?: string;
  alt: string;
  className?: string;
  eager?: boolean;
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
        loading={eager ? "eager" : "lazy"}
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
          "relative w-full h-full object-cover opacity-100 group-hover:scale-[1.03] transition-transform duration-300 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        }
      />
    </>
  );
}

interface LightboxEntry {
  src: string;
  thumb: string;
  fallback: string;
  eyebrow: string;
  title: string;
}

export function GalleryTabs({ initialTab = "photos" }: GalleryTabsProps) {
  const [filter, setFilter] = useState<string>(
    initialTab === "videos"
      ? `Videos (${VIDEO_CARDS.length})`
      : initialTab === "news"
        ? `News (${NEWS_CARDS.length})`
        : `All Photos (${PHOTO_CARDS.length})`
  );
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxEntry[];
    index: number;
  } | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoCard | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);
  const videoCloseRef = useRef<HTMLButtonElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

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

  const activePillIndex = Math.max(0, pills.indexOf(filter));

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % pills.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + pills.length) % pills.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = pills.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      setFilter(pills[nextIndex]);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const visiblePhotos = filter.startsWith("All Photos")
    ? PHOTO_CARDS
    : PHOTO_CARDS.filter((p) => p.category === filter);

  const openLightbox = (
    items: LightboxEntry[],
    index: number,
    triggerEl?: HTMLElement | null
  ) => {
    lastTriggerRef.current =
      triggerEl ?? (document.activeElement as HTMLElement | null);
    setLightboxState({ items, index });
  };

  const closeLightbox = useCallback(() => {
    setLightboxState(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const closeVideo = useCallback(() => {
    setActiveVideo(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const goPrevLightbox = useCallback(() => {
    setLightboxState((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index - 1 + prev.items.length) % prev.items.length,
          }
        : null
    );
  }, []);

  const goNextLightbox = useCallback(() => {
    setLightboxState((prev) =>
      prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
    );
  }, []);

  const isLightboxOpen = Boolean(lightboxState);
  const isVideoOpen = Boolean(activeVideo);

  useEffect(() => {
    if (isLightboxOpen) {
      requestAnimationFrame(() => {
        lightboxCloseRef.current?.focus();
      });
    }
  }, [isLightboxOpen]);

  useEffect(() => {
    if (isVideoOpen) {
      requestAnimationFrame(() => {
        videoCloseRef.current?.focus();
      });
    }
  }, [isVideoOpen]);

  useEffect(() => {
    const isModalOpen = isLightboxOpen || isVideoOpen;
    if (!isModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isLightboxOpen) closeLightbox();
        if (isVideoOpen) closeVideo();
      } else if (isLightboxOpen && e.key === "ArrowRight") {
        goNextLightbox();
      } else if (isLightboxOpen && e.key === "ArrowLeft") {
        goPrevLightbox();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [
    isLightboxOpen,
    isVideoOpen,
    closeLightbox,
    closeVideo,
    goNextLightbox,
    goPrevLightbox,
  ]);

  const photoLightboxItems: LightboxEntry[] = visiblePhotos.map((p) => ({
    src: p.full,
    thumb: p.thumb,
    fallback: p.fallback,
    eyebrow: p.eyebrow,
    title: p.title,
  }));

  const newsLightboxItems: LightboxEntry[] = NEWS_CARDS.map((n) => ({
    src: n.image,
    thumb: n.image,
    fallback: n.fallback,
    eyebrow: n.eyebrow,
    title: n.title,
  }));

  const currentLightbox = lightboxState
    ? lightboxState.items[lightboxState.index]
    : null;

  return (
    <div className="space-y-8">
      {/* Editorial Gallery Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E3DC] pb-6">
        <div className="space-y-2 max-w-2xl min-w-0">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Campus Life &amp; Moments
          </p>
          <h1 className="text-[clamp(1.625rem,1.2rem+2vw,2.75rem)] font-bold text-[#004D49] leading-[1.15] break-words">
            Campus &amp; Clinical Gallery
          </h1>
          <p className="text-[clamp(0.9375rem,0.9rem+0.25vw,1.0625rem)] text-slate-600 leading-relaxed">
            Explore our Mithapur hospital campus, clinical facilities, nursing
            education labs, and community health events.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#DCE6E1] text-xs font-semibold text-[#004D49] shadow-2xs self-start md:self-end shrink-0 max-w-full">
          <Images className="w-4 h-4 text-[#005450] shrink-0" />
          <span className="break-words">
            {PHOTO_CARDS.length} Photos &bull; {VIDEO_CARDS.length} Videos
            &bull; {NEWS_CARDS.length} News Clippings
          </span>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="space-y-1.5">
        <div className="relative">
          <div
            role="tablist"
            aria-label="Gallery Categories"
            className="flex items-center gap-2 overflow-x-auto pb-1.5 pr-10 sm:pr-0 sm:flex-wrap sm:overflow-visible"
          >
            {pills.map((pill, idx) => {
              const active = filter === pill;
              return (
                <button
                  key={pill}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`gallery-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="gallery-tabpanel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setFilter(pill)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`whitespace-nowrap shrink-0 min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] ${
                    active
                      ? "bg-[#005450] text-white shadow-xs"
                      : "bg-white text-slate-700 border border-[#E5E3DC] hover:border-[#005450]/40 hover:text-[#004D49]"
                  }`}
                >
                  {pill}
                </button>
              );
            })}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none sm:hidden absolute right-0 top-0 bottom-1.5 w-10 bg-gradient-to-l from-[#F8F7F4] via-[#F8F7F4]/80 to-transparent"
          />
        </div>
        <p className="text-[11px] font-medium text-slate-500 sm:hidden">
          Swipe left or right to view all categories &rarr;
        </p>
      </div>

      <div
        id="gallery-tabpanel"
        role="tabpanel"
        aria-labelledby={`gallery-tab-${activePillIndex}`}
      >
      {/* Editorial Photo Gallery */}
      {!isVideos && !isNews && (
        <div className="space-y-6">
          {visiblePhotos.length >= 3 ? (
            <>
              {/* Featured Top Editorial Row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                {visiblePhotos.slice(0, 2).map((card, idx) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={(e) =>
                      openLightbox(photoLightboxItems, idx, e.currentTarget)
                    }
                    className={`${
                      idx === 0 ? "md:col-span-7" : "md:col-span-5"
                    } group text-left bg-white rounded-2xl border border-[#E5E3DC] overflow-hidden shadow-xs hover:shadow-md hover:border-[#005450]/35 transition-all flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]`}
                  >
                    <div className="relative aspect-[4/3] md:aspect-auto md:h-[320px] lg:h-[360px] w-full bg-[#EFF4F2] overflow-hidden">
                      <GalleryCardImage
                        src={card.thumb}
                        fallback={card.fallback}
                        alt={card.title}
                        eager
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="p-4 sm:p-5 space-y-1 min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        {card.eyebrow}
                      </p>
                      <h2 className="text-base sm:text-lg font-bold text-[#004D49] leading-snug break-words">
                        {card.title}
                      </h2>
                    </div>
                  </button>
                ))}
              </div>

              {/* Responsive CSS Grid for Remaining Photos */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {visiblePhotos.slice(2).map((card, idx) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={(e) =>
                      openLightbox(photoLightboxItems, idx + 2, e.currentTarget)
                    }
                    className="group w-full text-left flex flex-col bg-white rounded-2xl border border-[#E5E3DC] overflow-hidden shadow-xs hover:shadow-md hover:border-[#005450]/35 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
                  >
                    <div className="relative aspect-[4/3] w-full bg-[#EFF4F2] overflow-hidden">
                      <GalleryCardImage
                        src={card.thumb}
                        fallback={card.fallback}
                        alt={card.title}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="p-4 space-y-1 min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#005450]">
                        {card.eyebrow}
                      </p>
                      <h2 className="text-sm font-bold text-[#004D49] leading-snug break-words">
                        {card.title}
                      </h2>
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visiblePhotos.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={(e) =>
                    openLightbox(photoLightboxItems, idx, e.currentTarget)
                  }
                  className="group text-left flex flex-col bg-white rounded-2xl border border-[#E5E3DC] overflow-hidden shadow-xs hover:shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#EFF4F2] overflow-hidden">
                    <GalleryCardImage
                      src={card.thumb}
                      fallback={card.fallback}
                      alt={card.title}
                      eager
                    />
                  </div>
                  <div className="p-4 space-y-1 min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#005450]">
                      {card.eyebrow}
                    </p>
                    <h2 className="text-sm sm:text-base font-bold text-[#004D49] leading-snug break-words">
                      {card.title}
                    </h2>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Video Gallery Grid */}
      {isVideos && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {VIDEO_CARDS.map((video) => (
            <article
              key={video.id}
              className="group min-w-0 bg-white rounded-2xl border border-[#E5E3DC] overflow-hidden shadow-xs hover:shadow-md hover:border-[#005450]/35 transition-all flex flex-col justify-between"
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setActiveVideo(video);
                }}
                className="text-left w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
              >
                <div className="relative aspect-video w-full bg-[#EFF4F2] overflow-hidden">
                  <GalleryCardImage
                    src={video.thumbnail}
                    alt={video.title}
                    eager
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <PlayCircle className="w-14 h-14 text-white drop-shadow-lg transition-transform duration-300 group-hover:scale-105" />
                  </div>
                </div>
                <div className="p-4 space-y-1.5 min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    {video.channel}
                  </p>
                  <h2 className="text-sm sm:text-base font-bold text-[#004D49] leading-snug break-words">
                    {video.title}
                  </h2>
                </div>
              </button>
              <div className="px-4 pb-3">
                <a
                  href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] py-2 text-xs font-semibold text-slate-600 hover:text-[#005450]"
                >
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Editorial News Clippings Grid */}
      {isNews && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {NEWS_CARDS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) =>
                openLightbox(newsLightboxItems, idx, e.currentTarget)
              }
              className="group min-w-0 text-left bg-white rounded-2xl border border-[#E5E3DC] p-4 shadow-xs hover:shadow-md hover:border-[#005450]/35 transition-all flex flex-col sm:flex-row gap-4 items-stretch focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
            >
              <div className="relative w-full aspect-[4/3] sm:w-44 sm:aspect-auto sm:min-h-[144px] shrink-0 rounded-xl bg-[#F8F7F4] border border-[#E5E3DC]/80 overflow-hidden">
                <GalleryCardImage
                  src={item.image}
                  fallback={item.fallback}
                  alt={item.title}
                  className="relative w-full h-full object-contain p-1.5 group-hover:scale-[1.03] transition-transform duration-300 motion-reduce:transition-none"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between py-1 min-w-0">
                <div className="space-y-1.5 min-w-0">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    <Newspaper className="w-3.5 h-3.5 shrink-0" />
                    <span className="break-words">{item.eyebrow}</span>
                  </p>
                  <h2 className="text-sm sm:text-base font-bold text-[#004D49] leading-snug break-words">
                    {item.title}
                  </h2>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 min-h-[36px] text-xs font-semibold text-[#005450]">
                  <Expand className="w-3.5 h-3.5 shrink-0" />
                  <span>Read Full Press Clipping</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
      </div>

      {/* Accessible Lightbox Modal (3-row layout: Top Bar, Middle Image Frame, Bottom Caption + Mobile Prev/Next) */}
      {lightboxState && currentLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLightbox.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[92dvh] flex flex-col bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Row 1: Top Bar (outside image area so Close never collides with Prev/Next) */}
            <div className="shrink-0 px-3.5 sm:px-5 py-2 bg-slate-900 text-white flex items-center justify-between gap-3 border-b border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#FFC776] truncate">
                  {currentLightbox.eyebrow}
                </span>
                <span className="text-xs font-semibold text-white/75 tabular-nums shrink-0">
                  &bull; {lightboxState.index + 1} / {lightboxState.items.length}
                </span>
              </div>
              <button
                ref={lightboxCloseRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close image preview"
                className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Row 2: Middle Image Frame */}
            <div
              className="relative flex-1 min-h-0 bg-slate-950 flex items-center justify-center overflow-hidden touch-pan-y p-2 sm:p-3"
              onTouchStart={(e) => {
                if (e.touches.length !== 1) return;
                touchStartRef.current = {
                  x: e.touches[0].clientX,
                  y: e.touches[0].clientY,
                };
              }}
              onTouchEnd={(e) => {
                if (!touchStartRef.current || e.changedTouches.length !== 1)
                  return;
                const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
                const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
                touchStartRef.current = null;
                if (
                  lightboxState.items.length > 1 &&
                  Math.abs(dx) >= 40 &&
                  Math.abs(dx) > Math.abs(dy)
                ) {
                  if (dx < 0) {
                    goNextLightbox();
                  } else {
                    goPrevLightbox();
                  }
                }
              }}
            >
              {lightboxState.items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrevLightbox}
                    aria-label="Previous image"
                    className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-black/70 hover:bg-black/90 text-white items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNextLightbox}
                    aria-label="Next image"
                    className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-black/70 hover:bg-black/90 text-white items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentLightbox.src}
                alt={currentLightbox.title}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (
                    img.src === currentLightbox.src &&
                    currentLightbox.thumb &&
                    currentLightbox.thumb !== currentLightbox.src
                  ) {
                    img.src = currentLightbox.thumb;
                  } else if (!img.src.endsWith("/images/campus-main.png")) {
                    img.src = "/images/campus-main.png";
                  }
                }}
                className="max-h-[calc(92dvh-12rem)] sm:max-h-[calc(92dvh-10rem)] w-auto max-w-full object-contain"
              />
            </div>

            {/* Row 3: Bottom Caption & Mobile Prev/Next Bar */}
            <div className="shrink-0 bg-white border-t border-slate-100 p-3 sm:p-4 flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1 max-h-24 overflow-y-auto pr-1">
                <p className="text-sm sm:text-base font-bold text-[#004D49] leading-snug break-words">
                  {currentLightbox.title}
                </p>
              </div>
              {lightboxState.items.length > 1 && (
                <div className="flex sm:hidden items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={goPrevLightbox}
                    aria-label="Previous image"
                    className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#EFF4F2] hover:bg-[#DCE6E1] border border-[#DCE6E1] text-[#004D49] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNextLightbox}
                    aria-label="Next image"
                    className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#005450] hover:bg-[#003D3A] text-white flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={closeVideo}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[92dvh] flex flex-col bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="shrink-0 px-3.5 sm:px-5 py-2 bg-slate-900 text-white flex items-center justify-between gap-3 border-b border-white/10">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#FFC776] truncate">
                {activeVideo.channel}
              </p>
              <button
                ref={videoCloseRef}
                type="button"
                onClick={closeVideo}
                aria-label="Close video player"
                className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 min-h-0 bg-black flex items-center justify-center">
              <div className="w-full max-w-[calc((92dvh-8.5rem)*16/9)] aspect-video">
                <iframe
                  title={activeVideo.title}
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
            <div className="shrink-0 max-h-24 overflow-y-auto p-3.5 sm:p-4 bg-white border-t border-slate-100">
              <p className="text-sm sm:text-base font-bold text-[#004D49] leading-snug break-words">
                {activeVideo.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

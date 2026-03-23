import { useEffect, useRef, useState } from "react";
import type { GalleryPhoto } from "../backend";
import { useActor } from "../hooks/useActor";

interface PhotoDisplay {
  url: string;
  caption: string;
}

const FALLBACK_PHOTOS: PhotoDisplay[] = [
  {
    url: "/assets/generated/gallery-wedding.dim_600x450.jpg",
    caption: "Elegant Wedding Reception",
  },
  {
    url: "/assets/generated/gallery-corporate.dim_600x400.jpg",
    caption: "Corporate Gala Dinner",
  },
  {
    url: "/assets/generated/gallery-desserts.dim_600x450.jpg",
    caption: "Artisan Dessert Station",
  },
  {
    url: "/assets/generated/gallery-outdoor.dim_600x400.jpg",
    caption: "Garden Party Grazing",
  },
  {
    url: "/assets/generated/gallery-appetizers.dim_600x450.jpg",
    caption: "Fine Dining Appetizers",
  },
  {
    url: "/assets/generated/gallery-private.dim_600x400.jpg",
    caption: "Private Dinner Party",
  },
];

export default function GalleryStrip() {
  const { actor, isFetching } = useActor();
  const [photos, setPhotos] = useState<PhotoDisplay[]>(FALLBACK_PHOTOS);
  const rafRef = useRef<number | null>(null);
  const isPausedRef = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!actor || isFetching) return;
    actor
      .getAllPhotos()
      .then((data: GalleryPhoto[]) => {
        if (data.length > 0) {
          setPhotos(
            data.map((p) => ({
              url: p.image.getDirectURL(),
              caption: p.caption,
            })),
          );
        }
      })
      .catch(() => {});
  }, [actor, isFetching]);

  useEffect(() => {
    const updateScales = () => {
      if (!isPausedRef.current) {
        const cards = document.querySelectorAll<HTMLElement>(".gallery-card");
        const centerX = window.innerWidth / 2;
        for (const el of cards) {
          const rect = el.getBoundingClientRect();
          const cardCenter = rect.left + rect.width / 2;
          const distFromCenter = Math.abs(cardCenter - centerX);
          const normalizedDist = distFromCenter / (window.innerWidth / 2);
          const scale = Math.max(0.65, 1 - normalizedDist * 0.35);
          el.style.transform = `scale(${scale})`;
        }
      }
      rafRef.current = requestAnimationFrame(updateScales);
    };
    rafRef.current = requestAnimationFrame(updateScales);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    isPausedRef.current = true;
    if (trackRef.current) trackRef.current.style.animationPlayState = "paused";
  };

  const handleMouseLeave = () => {
    isPausedRef.current = false;
    if (trackRef.current) trackRef.current.style.animationPlayState = "running";
  };

  const speed = photos.length * 4;
  const repeated = [
    ...photos.map((p, i) => ({ ...p, uid: `a-${i}` })),
    ...photos.map((p, i) => ({ ...p, uid: `b-${i}` })),
    ...photos.map((p, i) => ({ ...p, uid: `c-${i}` })),
  ];

  return (
    <div
      className="w-full overflow-hidden py-2"
      style={{ background: "oklch(0.18 0.025 40)" }}
    >
      <style>{`
        @keyframes gallery-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 3)); }
        }
        .gallery-track {
          display: flex;
          gap: 16px;
          width: max-content;
          animation: gallery-scroll ${speed}s linear infinite;
        }
      `}</style>
      <div
        ref={trackRef}
        className="gallery-track"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {repeated.map((photo) => (
          <div
            key={photo.uid}
            className="flex-shrink-0"
            style={{ width: 260, height: 180 }}
          >
            <div
              className="gallery-card relative w-full h-full rounded-lg overflow-hidden group"
              style={{ transformOrigin: "center center" }}
            >
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <p className="text-white text-xs font-medium font-sans">
                  {photo.caption}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

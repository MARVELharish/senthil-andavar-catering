import { motion } from "motion/react";
import { useEffect, useState } from "react";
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

export default function Gallery() {
  const { actor, isFetching } = useActor();
  const [photos, setPhotos] = useState<PhotoDisplay[]>([]);
  const [loading, setLoading] = useState(true);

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
        } else {
          setPhotos(FALLBACK_PHOTOS);
        }
      })
      .catch(() => setPhotos(FALLBACK_PHOTOS))
      .finally(() => setLoading(false));
  }, [actor, isFetching]);

  const displayPhotos = loading
    ? FALLBACK_PHOTOS
    : photos.length > 0
      ? photos
      : FALLBACK_PHOTOS;

  return (
    <section
      id="gallery"
      className="py-24"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.88 0.025 78) 0%, oklch(0.931 0.029 80) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-amber-gold text-sm font-bold uppercase tracking-[0.3em] mb-3">
            Visual Stories
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-deep-brown mb-4">
            Gallery
          </h2>
          <div className="w-16 h-0.5 bg-amber-gold mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {displayPhotos.map((photo, idx) => (
            <motion.div
              key={photo.caption}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`group relative overflow-hidden rounded-xl ${
                idx === 0 || idx === 3 ? "row-span-2" : ""
              } cursor-pointer`}
              data-ocid={`gallery.item.${idx + 1}`}
            >
              <img
                src={photo.url}
                alt={photo.caption}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  idx === 0 || idx === 3 ? "h-80 md:h-[500px]" : "h-48 md:h-56"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A120E]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="font-sans text-white text-sm font-medium">
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

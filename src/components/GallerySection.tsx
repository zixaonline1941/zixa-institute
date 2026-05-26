import Image from "next/image";
import { images } from "@/lib/site";

const gallery = [
  {
    src: images.lab,
    title: "Computer Lab",
    alt: "Computer lab for accounting and IT courses at ZIXA Chomu",
  },
  {
    src: images.classroom,
    title: "Practical Classes",
    alt: "Students learning accounting in a classroom in Chomu Jaipur",
  },
  {
    src: images.workshop,
    title: "Live Workshops",
    alt: "Live project workshop for accounting and digital marketing learners",
  },
  {
    src: images.certificate,
    title: "Certification",
    alt: "Certificate focused career training at ZIXA Accounting Institute",
  },
];

export default function GallerySection() {
  return (
    <section className="section-padding bg-surface">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Gallery</span>
          <h2 className="section-title mt-4">Modern Learning Environment</h2>
          <p className="section-lede mt-5">
            A clean, practical setup for accounting classes, IT courses, live
            projects, and career guidance in Chomu Jaipur.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {gallery.map((item, index) => (
            <figure
              key={item.title}
              className={`group relative min-h-[260px] overflow-hidden rounded-lg ${
                index === 0 ? "md:col-span-2 md:row-span-2 md:min-h-[540px]" : ""
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 768px) 100vw, 560px"
                    : "(max-width: 768px) 100vw, 280px"
                }
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-primary/80 px-4 py-3 text-sm font-black text-gold">
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

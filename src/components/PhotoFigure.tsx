import Image from "next/image";
import Link from "next/link";
import type { Photo } from "@/lib/site-photos";

/** A credited photo that fills its box. The caption links to the full credits. */
export function PhotoFigure({
  photo,
  sizes,
  className = "",
  position = "center",
  preload = false,
  captionClassName = "bottom-0 left-0",
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  position?: string;
  preload?: boolean;
  /** Corner for the caption, when something overlaps the default one. */
  captionClassName?: string;
}) {
  return (
    <figure className={`relative overflow-hidden bg-green-700 ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} preload={preload} className="object-cover" style={{ objectPosition: position }} />
      <figcaption className={`on-dark absolute max-w-full bg-green-900 px-3 py-1.5 text-[0.75rem] leading-snug text-sand ${captionClassName}`}>
        {photo.place}.{" "}
        <Link href="/photo-credits" className="underline underline-offset-2">
          Photo: {photo.author}
        </Link>
      </figcaption>
    </figure>
  );
}

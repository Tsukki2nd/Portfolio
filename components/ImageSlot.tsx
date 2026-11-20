import Image from "next/image";

type Props = {
  src?: string;
  alt?: string;
  label?: string;
};

// Shows your image if `src` is set, otherwise a dashed placeholder box.
// The parent element decides the size (it should have an aspect-ratio or a height).
export default function ImageSlot({ src, alt = "", label = "Add an image" }: Props) {
  if (src) {
    return (
      <div className="slot">
        <Image src={src} alt={alt} fill sizes="(max-width: 800px) 100vw, 50vw" style={{ objectFit: "cover" }} />
      </div>
    );
  }
  return (
    <div className="slot placeholder">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="9" cy="9" r="1.6" />
        <path d="M21 15l-5-5L5 21" />
      </svg>
      <span>{label}</span>
    </div>
  );
}

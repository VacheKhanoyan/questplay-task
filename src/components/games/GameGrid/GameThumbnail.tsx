import Image from "next/image";

export default function GameThumbnail({
  url,
  altText,
}: {
  url: string;
  altText: string;
}) {
  return (
    <div className="relative h-48 w-full bg-gray-100 overflow-hidden rounded-t-lg">
      <Image
        src={url}
        alt={altText}
        fill
        className="object-fill transition-transform duration-300 hover:scale-110"
        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
      />
    </div>
  );
}

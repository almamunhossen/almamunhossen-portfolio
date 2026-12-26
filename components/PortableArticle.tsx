import { PortableText } from "@portabletext/react";
import { urlFor } from "@/lib/sanity";

export default function PortableArticle({ value }: { value: any[] }) {
  return <div className="prose prose-invert prose-lg max-w-none mt-10">
    <PortableText value={value || []} components={{
      types: {
        image: ({ value: imageValue }) => {
          const src = urlFor(imageValue)?.width(1200).url();
          return src ? <img src={src} alt={imageValue.alt || ""} className="rounded-xl w-full" /> : null;
        }
      }
    }} />
  </div>;
}

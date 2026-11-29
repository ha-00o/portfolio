import PageImage from "./PageImage";
import type { PageData } from "@/data/site";

/** PDF 한 장을 조각 이미지들로 이어 붙여 보여 준다. */
export default function PageImages({
  page,
  alt,
  priorityCount = 0,
}: {
  page: PageData;
  alt: string;
  priorityCount?: number;
}) {
  const n = page.slices.length;
  return (
    <div className="page-images">
      {page.slices.map((s, i) => (
        <PageImage
          key={s.src}
          slice={s}
          alt={n > 1 ? `${alt} (${i + 1}/${n})` : alt}
          priority={i < priorityCount}
        />
      ))}
    </div>
  );
}

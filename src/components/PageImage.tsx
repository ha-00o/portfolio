import type { Slice } from "@/data/site";

/**
 * PDF에서 변환한 한 조각.
 * - AVIF 우선, 안 되면 WebP (화면 너비에 따라 1440px / 2880px 중 골라 받음)
 * - width/height 를 미리 알려 줘서 로딩 중에도 자리가 잡혀 있다(레이아웃 밀림 방지)
 * - priority 인 조각(첫 화면)은 바로, 나머지는 화면 가까이 왔을 때 불러온다
 */
export default function PageImage({
  slice,
  alt,
  priority = false,
}: {
  slice: Slice;
  alt: string;
  priority?: boolean;
}) {
  const set = (ext: string) => `${slice.src}-1440.${ext} 1440w, ${slice.src}-2880.${ext} 2880w`;
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes="100vw" />
      <source type="image/webp" srcSet={set("webp")} sizes="100vw" />
      <img
        className="page-img"
        src={`${slice.src}-1440.webp`}
        width={slice.w}
        height={slice.h}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  );
}
